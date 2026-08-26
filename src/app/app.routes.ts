import { Routes } from '@angular/router';

import { Homepage } from './components/homepage/homepage';
import { About } from './components/about/about';
import { NotFound } from './components/not-found/not-found';

const titleBase: string = 'OptiCharge';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full', title: titleBase },
    { path: 'home', component: Homepage, title: titleBase },
    { path: 'about', component: About, title: `${titleBase} | About us` },
    { path: '**', component: NotFound, title: `${titleBase} | Error 404` }
];
