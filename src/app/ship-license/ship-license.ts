import { Component } from '@angular/core';

@Component({
  selector: 'app-ship-license',
  standalone: true,
  templateUrl: './ship-license.html',
  styleUrls: ['./ship-license.css']
})
export class ShipLicenseComponent {
  openPreview() {
    // This opens the preview route in a new browser tab
    window.open(window.location.origin + '/preview', '_blank');
  }
}