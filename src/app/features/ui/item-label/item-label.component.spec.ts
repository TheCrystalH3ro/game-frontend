import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemLabelComponent } from './item-label.component';

describe('ItemLabelComponent', () => {
  let component: ItemLabelComponent;
  let fixture: ComponentFixture<ItemLabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemLabelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemLabelComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
