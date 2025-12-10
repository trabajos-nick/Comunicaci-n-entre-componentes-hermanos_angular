import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BarraInteraccion } from './barra-interaccion';

describe('BarraInteraccion', () => {
  let component: BarraInteraccion;
  let fixture: ComponentFixture<BarraInteraccion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraInteraccion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BarraInteraccion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
