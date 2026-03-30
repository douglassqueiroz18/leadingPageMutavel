import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrincipalEdit } from './principal-edit';

describe('PrincipalEdit', () => {
  let component: PrincipalEdit;
  let fixture: ComponentFixture<PrincipalEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrincipalEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrincipalEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
