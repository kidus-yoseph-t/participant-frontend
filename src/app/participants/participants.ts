import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmModal } from '../shared/confirm-modal/confirm-modal';
import { ParticipantService } from '../core/services/participant-service';
import { NotificationServices } from '../core/services/notification-services';
import { LoadingService } from '../core/services/loading-service';
import { ParticipantsModel } from '../core/models/participants.model';

type StatusFilter = 'ALL' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

@Component({
  imports: [RouterLink, ConfirmModal],
  selector: 'app-participants',
  templateUrl: './participants.html',
})
export class Participants implements OnInit {
  private participantService = inject(ParticipantService);
  private notify = inject(NotificationServices);
  private participants = this.participantService.getParticipants();

  loading = inject(LoadingService).isLoading;

  readonly statuses: StatusFilter[] = ['ALL', 'ACTIVE', 'INACTIVE', 'SUSPENDED'];
  readonly skeletonRows = [1, 2, 3, 4, 5];

  searchTerm = signal('');
  statusFilter = signal<StatusFilter>('ALL');
  pendingDelete = signal<ParticipantsModel | null>(null);

  counts = computed<Record<StatusFilter, number>>(() => {
    const all = this.participants();
    return {
      ALL: all.length,
      ACTIVE: all.filter(p => p.status === 'ACTIVE').length,
      INACTIVE: all.filter(p => p.status === 'INACTIVE').length,
      SUSPENDED: all.filter(p => p.status === 'SUSPENDED').length,
    };
  });

  filteredParticipants = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const status = this.statusFilter();

    const matches = this.participants().filter(p =>
      (status === 'ALL' || p.status === status) &&
      (!term || p.name.toLowerCase().includes(term) || p.bic.toLowerCase().includes(term))
    );
    return [...matches].sort((a, b) => a.name.localeCompare(b.name));
  });

  deleteMessage = computed(() => {
    const p = this.pendingDelete();
    return p
      ? `Are you sure you want to delete this bank? "${p.name}" will be removed permanently.`
      : '';
  });

  ngOnInit(): void {
    this.participantService.load();
  }

  logoUrl(p: ParticipantsModel): string | null {
    return this.participantService.logoUrl(p);
  }

  askDelete(p: ParticipantsModel): void {
    this.pendingDelete.set(p);
  }

  cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  confirmDelete(): void {
  const p = this.pendingDelete();
  if (!p || p.id === undefined) return;
  const id = p.id;                          // a plain number from here on
  this.pendingDelete.set(null);

  this.participantService.deleteParticipant(id).subscribe({
    next: () => this.notify.success(`"${p.name}" was deleted successfully.`),
    error: () => {},   // the error interceptor already showed the message
  });
}
}