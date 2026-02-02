import { Routes } from '@angular/router';
import { UploadComponent } from './components/upload/upload.component';
import { PaperListComponent } from './components/paper-list/paper-list.component';
import { ScopusFetchComponent } from './components/scopus-fetch/scopus-fetch.component';

export const routes: Routes = [
  { path: '', redirectTo: '/upload', pathMatch: 'full' },
  { path: 'upload', component: UploadComponent },
  { path: 'papers', component: PaperListComponent },
  { path: 'scopus-fetch', component: ScopusFetchComponent }
];

