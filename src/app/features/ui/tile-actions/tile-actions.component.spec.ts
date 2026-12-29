import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TileActionsComponent } from './tile-actions.component';

describe('TileActionsComponent', () => {
  let component: TileActionsComponent;
  let fixture: ComponentFixture<TileActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TileActionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TileActionsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
