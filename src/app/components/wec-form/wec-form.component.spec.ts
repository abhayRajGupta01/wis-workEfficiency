import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WecFormComponent } from './wec-form.component';

describe('WecFormComponent', () => {
  let component: WecFormComponent;
  let fixture: ComponentFixture<WecFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WecFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WecFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
