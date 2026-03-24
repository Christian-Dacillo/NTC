import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShipLicenseComponent } from './ship-license';

describe('ShipLicenseComponent', () => {
  let component: ShipLicenseComponent;
  let fixture: ComponentFixture<ShipLicenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipLicenseComponent] // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(ShipLicenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the ship license component', () => {
    expect(component).toBeTruthy();
  });

  it('should call window.open when openPreview() is invoked', () => {
    spyOn(window, 'open');
    component.openPreview();
    expect(window.open).toHaveBeenCalledWith(
      window.location.origin + '/preview',
      '_blank'
    );
  });
});

function spyOn(window: Window & typeof globalThis, arg1: string) {
  throw new Error('Function not implemented.');
}
