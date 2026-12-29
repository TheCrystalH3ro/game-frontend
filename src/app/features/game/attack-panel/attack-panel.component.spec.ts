import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttackPanelComponent } from './attack-panel.component';

describe('AttackPanelComponent', () => {
  let component: AttackPanelComponent;
  let fixture: ComponentFixture<AttackPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttackPanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AttackPanelComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
