import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'upload', loadComponent: () => import('./pages/upload/upload').then(m => m.UploadComponent) },
  { path: 'interview', loadComponent: () => import('./pages/interview/interview').then(m => m.InterviewComponent) },
  { path: 'preview', loadComponent: () => import('./pages/preview/preview').then(m => m.PreviewComponent) },
  { path: 'export', loadComponent: () => import('./pages/export/export').then(m => m.ExportComponent) },
  { path: '**', redirectTo: '' },
];
