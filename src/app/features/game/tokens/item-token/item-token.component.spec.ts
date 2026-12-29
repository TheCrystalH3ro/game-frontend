import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemTokenComponent } from './item-token.component';

describe('ItemTokenComponent', () => {
  let component: ItemTokenComponent;
  let fixture: ComponentFixture<ItemTokenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemTokenComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemTokenComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
