import { Routes } from '@angular/router';
import { Login } from './login/login'
import { Participants } from './participants/participants'
import { NotFound } from './not-found/not-found';
import { ParticipantForm } from './participant-form/participant-form';
import { authGuard } from './core/guards/auth-guard';
import { Shell } from './layouts/shell/shell';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login,
        title: 'Login'
    },

    {
        path: '',
        component: Shell,
        canActivate: [authGuard],
        children: [
        { path: 'participants', component: Participants, title: 'Participants' },
        { path: 'participants/new', component: ParticipantForm, title: "Add Participant" },
        { path: 'participants/edit/:id', component: ParticipantForm, title: "Edit Participant"},
        ],
    },
    {
        path: '**',
        component: NotFound,
        title: 'Not Found'
    }

];
