import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrentWeekProductsComponent } from './current-week-products.component';

describe('CurrentWeekProductsComponent', () => {
  let component: CurrentWeekProductsComponent;
  let fixture: ComponentFixture<CurrentWeekProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrentWeekProductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CurrentWeekProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
