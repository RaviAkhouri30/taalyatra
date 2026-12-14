import { type Routes } from '@angular/router';
import { providePrint } from '@core/config/provide-print';

/** Privacy feature: one page, lazy-loaded from `app.routes.ts`, with printing for its download. */
const privacyRoutes: Routes = [
  {
    path: '',
    providers: [providePrint()],
    loadComponent: () => import('./components/privacy-page/privacy-page.component'),
  },
];

export default privacyRoutes;
