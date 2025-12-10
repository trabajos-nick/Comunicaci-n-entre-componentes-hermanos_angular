import { Routes } from '@angular/router';
import { PageA } from './pages/page-a/page-a';
import { PageB } from './pages/page-b/page-b';
import { PageC } from './pages/page-c/page-c';

export const routes: Routes = [
  { path: 'a', component: PageA },
  { path: 'b', component: PageB },
  { path: 'c', component: PageC },
  { path: '', redirectTo: '/a', pathMatch: 'full' }
];
