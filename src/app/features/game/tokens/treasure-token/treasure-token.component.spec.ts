import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreasureTokenComponent } from './treasure-token.component';

describe('TreasureTokenComponent', () => {
  let component: TreasureTokenComponent;
  let fixture: ComponentFixture<TreasureTokenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreasureTokenComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TreasureTokenComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
