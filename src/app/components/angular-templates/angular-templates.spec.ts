import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngularTemplates } from './angular-templates';

describe('AngularTemplates', () => {
  let component: AngularTemplates;
  let fixture: ComponentFixture<AngularTemplates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AngularTemplates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AngularTemplates);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
