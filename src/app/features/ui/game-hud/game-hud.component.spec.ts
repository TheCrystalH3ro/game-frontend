import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameHudComponent } from './game-hud.component';

describe('GameHudComponent', () => {
  let component: GameHudComponent;
  let fixture: ComponentFixture<GameHudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameHudComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GameHudComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
