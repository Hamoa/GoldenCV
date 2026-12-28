import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvWizardComponent } from './cv-wizard.component';

describe('CvWizardComponent', () => {
  let component: CvWizardComponent;
  let fixture: ComponentFixture<CvWizardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvWizardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvWizardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
