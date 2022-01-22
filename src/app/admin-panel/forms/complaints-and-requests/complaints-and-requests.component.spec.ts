import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComplaintsAndRequestsComponent } from './complaints-and-requests.component';

describe('ComplaintsAndRequestsComponent', () => {
  let component: ComplaintsAndRequestsComponent;
  let fixture: ComponentFixture<ComplaintsAndRequestsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComplaintsAndRequestsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComplaintsAndRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
