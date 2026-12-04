import { Routes } from '@angular/router';
import { AboutPage } from './pages/about-page/about-page';
import { EducationPage } from './pages/education-page/education-page';
import { ExperiencePage } from './pages/experience-page/experience-page';
import { PlansPage } from './pages/plans-page/plans-page';

const languages = ['en', 'ru', 'kk'];

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'en/about' },
  ...languages.flatMap((language) => [
    { path: `${language}/about`, component: AboutPage },
    { path: `${language}/education`, component: EducationPage },
    { path: `${language}/experience`, component: ExperiencePage },
    { path: `${language}/plans`, component: PlansPage },
  ]),
  { path: '**', redirectTo: 'en/about' },
];
