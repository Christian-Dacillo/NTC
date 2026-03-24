import { Routes } from '@angular/router';
import { ShipLicenseComponent } from './ship-license/ship-license';
import { ShipLicensePreviewComponent } from './ship-license/ship-license-preview';

export const routes: Routes = [
  { path: '', component: ShipLicenseComponent },          // main form page
  { path: 'preview', component: ShipLicensePreviewComponent } // preview page with Print button
];