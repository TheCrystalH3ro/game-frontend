import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonsterSpriteComponent } from './monster-sprite.component';

describe('MonsterSpriteComponent', () => {
  let component: MonsterSpriteComponent;
  let fixture: ComponentFixture<MonsterSpriteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonsterSpriteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MonsterSpriteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
