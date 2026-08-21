import { Routes } from '@angular/router';

import { Homepage } from './components/homepage/homepage';
import { About } from './components/about/about';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Homepage },
    { path: 'about', component: About },
    { path: '**', component: NotFound }
];
