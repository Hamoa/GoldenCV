import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ProfileUserComponent } from './profile-user/profile-user.component';
import { SimulatorComponent } from './tools/simulator/simulator.component';
import { TraductorComponent } from './tools/traductor/traductor.component';

export const routes: Routes = [
  {
    path: 'app',
    loadComponent: () => import('./app.component').then((m) => m.AppComponent),
    children: [
      {
        path: '',
        redirectTo: 'create-cv',
        pathMatch: 'full',
      },
      {
        path: 'create-cv',
        loadComponent: () =>
          import('./create-cv/create-cv.component').then(
            (m) => m.CreateCvComponent,
          ),
        children: [
          {
            path: '',
            redirectTo: 'choice-model',
            pathMatch: 'full',
          },
          {
            path: 'choice-model',
            loadComponent: () =>
              import('./create-cv/choice-model/choice-model.component').then(
                (m) => m.ChoiceModelComponent,
              ),
          },
          {
            path: 'cv-wizard',
            loadComponent: () =>
              import('./create-cv/cv-wizard/cv-wizard.component').then(
                (m) => m.CvWizardComponent,
              ),
          },
          {
            path: 'profile-user',
            loadComponent: () =>
              import('./profile-user/profile-user.component').then(
                (m) => m.ProfileUserComponent,
              ),
          },
        ],
      },
      {
        path: 'tools',
        loadComponent: () =>
          import('./tools/tools.component').then((m) => m.ToolsComponent),
        children: [
          {
            path: '',
            redirectTo: 'simulator',
            pathMatch: 'full',
          },
          {
            path: 'simulator',
            component: SimulatorComponent,
          },
          {
            path: 'traductor',
            component: TraductorComponent,
          },
        ],
      },
    ],
  },
];
