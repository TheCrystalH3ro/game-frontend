import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonsterTokenComponent } from './monster-token.component';

describe('MonsterTokenComponent', () => {
  let component: MonsterTokenComponent;
  let fixture: ComponentFixture<MonsterTokenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonsterTokenComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MonsterTokenComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
