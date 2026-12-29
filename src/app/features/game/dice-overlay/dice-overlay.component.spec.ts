import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiceOverlayComponent } from './dice-overlay.component';

describe('DiceOverlayComponent', () => {
  let component: DiceOverlayComponent;
  let fixture: ComponentFixture<DiceOverlayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiceOverlayComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DiceOverlayComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
