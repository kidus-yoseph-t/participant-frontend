import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth-services';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgTemplateOutlet],
  templateUrl: './shell.html',
  selector: 'app-shell'
})
export class Shell {
  private auth = inject(AuthService);

  menuOpen = signal(false);
  username = this.auth.username;
  initial = computed(() => (this.auth.username() ?? '?').charAt(0).toUpperCase());

  logout(): void {
    this.menuOpen.set(false);
    this.auth.logout();
  }
}