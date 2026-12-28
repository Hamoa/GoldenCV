import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppValidatorsComponent } from './app-validators.component';

describe('AppValidatorsComponent', () => {
  let component: AppValidatorsComponent;
  let fixture: ComponentFixture<AppValidatorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppValidatorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppValidatorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
