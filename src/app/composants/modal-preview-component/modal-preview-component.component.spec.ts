import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalPreviewComponentComponent } from './modal-preview-component.component';

describe('ModalPreviewComponentComponent', () => {
  let component: ModalPreviewComponentComponent;
  let fixture: ComponentFixture<ModalPreviewComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalPreviewComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalPreviewComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
