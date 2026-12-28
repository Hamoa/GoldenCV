import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvClassicModelPreviewComponent } from './cv-classic-model-preview.component';

describe('CvClassicModelPreviewComponent', () => {
  let component: CvClassicModelPreviewComponent;
  let fixture: ComponentFixture<CvClassicModelPreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvClassicModelPreviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvClassicModelPreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
