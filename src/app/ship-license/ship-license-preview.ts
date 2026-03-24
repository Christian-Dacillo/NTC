import { Component } from '@angular/core';

@Component({
  selector: 'app-ship-license-preview',
  standalone: true,
  templateUrl: './ship-license-preview.html',
  styleUrls: ['./ship-license.css']
})
export class ShipLicensePreviewComponent {
  print() {
    window.print();
  }
}