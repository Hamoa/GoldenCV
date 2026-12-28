import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoldenButtonComponent } from './golden-button.component';

describe('GoldenButtonComponent', () => {
  let component: GoldenButtonComponent;
  let fixture: ComponentFixture<GoldenButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoldenButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoldenButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
