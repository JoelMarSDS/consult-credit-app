import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCreditComponent } from './listcredit.component';

describe('ListcreditComponent', () => {
  let component: ListCreditComponent;
  let fixture: ComponentFixture<ListCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
