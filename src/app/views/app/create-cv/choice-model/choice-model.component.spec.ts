import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoiceModelComponent } from './choice-model.component';

describe('ChoiceModelComponent', () => {
  let component: ChoiceModelComponent;
  let fixture: ComponentFixture<ChoiceModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoiceModelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChoiceModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
