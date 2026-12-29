import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurnInfoComponent } from './turn-info.component';

describe('TurnInfoComponent', () => {
  let component: TurnInfoComponent;
  let fixture: ComponentFixture<TurnInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurnInfoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TurnInfoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
