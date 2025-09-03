import { Routes } from '@angular/router';
import { TemplateForms } from './components/template-forms/template-forms';
import { AngularTemplates } from './components/angular-templates/angular-templates';
import { ReactiveForms } from './components/reactive-forms/reactive-forms';
import { Login } from './components/login/login';
import { Layout } from './components/layout/layout';
import { loginAuthGuard } from './gaurds/login-auth-guard';
import { ObservablesAndRxJS } from './components/observables-and-rx-js/observables-and-rx-js';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: Layout,
        canActivate : [loginAuthGuard],
        children: [
            {
                path: 'angulartemplates',
                component: AngularTemplates
            },
            {
                path: 'templateforms',
                component: TemplateForms
            },
            {
                path: 'reactiveforms',
                component: ReactiveForms
            },
            {
                path: 'observablesandrxjs',
                component: ObservablesAndRxJS
            }
        ]
    }
];
