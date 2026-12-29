import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingTileComponent } from './pending-tile.component';

describe('PendingTileComponent', () => {
  let component: PendingTileComponent;
  let fixture: ComponentFixture<PendingTileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingTileComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PendingTileComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
