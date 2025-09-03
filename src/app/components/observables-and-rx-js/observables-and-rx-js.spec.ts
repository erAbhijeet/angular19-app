import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservablesAndRxJS } from './observables-and-rx-js';

describe('ObservablesAndRxJS', () => {
  let component: ObservablesAndRxJS;
  let fixture: ComponentFixture<ObservablesAndRxJS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObservablesAndRxJS]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObservablesAndRxJS);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
