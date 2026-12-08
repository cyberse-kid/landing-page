import { Routes } from '@angular/router';
import { LandingComponent } from './landing';
import { GestionTributariaComponent } from './pages/sistema-gestion-tributaria/sistema-gestion-tributaria';
import { SmartrecruitComponent } from './pages/smartrecruit/smartrecruit';
import { StreamClipperComponent } from './pages/stream-clipper/stream-clipper';
import { BackupSecretaryComponent } from './pages/backup-secretary/backup-secretary';

export const routes: Routes = [
  { path: '', component: LandingComponent, title: 'Nicolás Contreras · Desarrollador Full Stack' },
  { path: 'proyecto/gestion-tributaria', component: GestionTributariaComponent, title: 'Gestión Tributaria · NUAM' },
  { path: 'proyecto/smartrecruit', component: SmartrecruitComponent, title: 'SmartIRecruit' },
  { path: 'proyecto/stream-clipper', component: StreamClipperComponent, title: 'Stream Clipper' },
  { path: 'proyecto/backup-secretary', component: BackupSecretaryComponent, title: 'Backup Secretary' },
  { path: '**', redirectTo: '' }
];
