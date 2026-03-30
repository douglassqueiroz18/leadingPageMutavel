import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavBarEdit } from './nav-bar-edit';

describe('NavBarEdit', () => {
  let component: NavBarEdit;
  let fixture: ComponentFixture<NavBarEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavBarEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavBarEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
