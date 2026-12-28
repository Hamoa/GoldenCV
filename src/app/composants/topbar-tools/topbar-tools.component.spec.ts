import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopbarToolsComponent } from './topbar-tools.component';

describe('TopbarToolsComponent', () => {
  let component: TopbarToolsComponent;
  let fixture: ComponentFixture<TopbarToolsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopbarToolsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopbarToolsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
