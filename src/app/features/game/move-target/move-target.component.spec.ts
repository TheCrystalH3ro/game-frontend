import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoveTargetComponent } from './move-target.component';

describe('MoveTargetComponent', () => {
  let component: MoveTargetComponent;
  let fixture: ComponentFixture<MoveTargetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoveTargetComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MoveTargetComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
