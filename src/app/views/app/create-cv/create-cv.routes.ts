import { ProfileUserComponent } from './../profile-user/profile-user.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'create-cv',
    loadComponent: () =>
      import('./create-cv.component').then((m) => m.CreateCvComponent),
    children: [
      {
        path: '',
        redirectTo: 'cv-wizard',
        pathMatch: 'full',
      },
      {
        path: 'choice-model',
        loadComponent: () =>
          import('./choice-model/choice-model.component').then(
            (m) => m.ChoiceModelComponent
          ),
      },
      {
        path: 'cv-wizard',
        loadComponent: () =>
          import('./cv-wizard/cv-wizard.component').then(
            (m) => m.CvWizardComponent
          ),
      },
    ],
  },
];
