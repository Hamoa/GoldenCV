import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvCardPreniumComponent } from './cv-card-prenium.component';

describe('CvCardPreniumComponent', () => {
  let component: CvCardPreniumComponent;
  let fixture: ComponentFixture<CvCardPreniumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvCardPreniumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvCardPreniumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
