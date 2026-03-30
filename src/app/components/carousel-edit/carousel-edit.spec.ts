import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselEdit } from './carousel-edit';

describe('CarouselEdit', () => {
  let component: CarouselEdit;
  let fixture: ComponentFixture<CarouselEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarouselEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
