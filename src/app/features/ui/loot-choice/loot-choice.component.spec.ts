import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LootChoiceComponent } from './loot-choice.component';

describe('LootChoiceComponent', () => {
  let component: LootChoiceComponent;
  let fixture: ComponentFixture<LootChoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LootChoiceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LootChoiceComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
