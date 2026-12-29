import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DungeonGridComponent } from './dungeon-grid.component';

describe('DungeonGridComponent', () => {
  let component: DungeonGridComponent;
  let fixture: ComponentFixture<DungeonGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DungeonGridComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DungeonGridComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
