import { ComponentFixture, TestBed } from '@angular/core/testing';

import { XivCollectionsComponent } from './xiv-collections.component';

describe('XivCollectionsComponent', () => {
  let component: XivCollectionsComponent;
  let fixture: ComponentFixture<XivCollectionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [XivCollectionsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(XivCollectionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
