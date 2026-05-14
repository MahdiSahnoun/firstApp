import { Routes } from '@angular/router';

import { MemberFormComponent } from './member-form/member-form.component';
import { MemberComponent } from './member/member.component';
import { Template } from './template/template';
import { Events } from './events/events';
import { Dashboard } from './dashboard/dashboard';
import { Tools } from './tools/tools';
import { Articles } from './articles/articles';
import { Login } from './login/login';
import { authGuard } from '../services/auth.guard';

export const routes: Routes = [
    { path: 'login', component: Login },
    {
        path: '',
        component: Template,
        canActivate: [authGuard],
        children: [
            { path: 'create', component: MemberFormComponent },
            { path: 'edit/:id', component: MemberFormComponent },
            { path: 'dashboard', component: Dashboard },
            { path: 'events', component: Events },
            { path: 'member', component: MemberComponent },
            { path: 'tools', component: Tools },
            { path: 'articles', component: Articles },
            { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
        ]
    },
    { path: '**', redirectTo: 'login' }
];

