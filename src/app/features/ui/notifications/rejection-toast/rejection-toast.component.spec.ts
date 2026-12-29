import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectionToastComponent } from './rejection-toast.component';

describe('RejectionToastComponent', () => {
  let component: RejectionToastComponent;
  let fixture: ComponentFixture<RejectionToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RejectionToastComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RejectionToastComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
