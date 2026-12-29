import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurnAnnouncementComponent } from './turn-announcement.component';

describe('TurnAnnouncementComponent', () => {
  let component: TurnAnnouncementComponent;
  let fixture: ComponentFixture<TurnAnnouncementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurnAnnouncementComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TurnAnnouncementComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
