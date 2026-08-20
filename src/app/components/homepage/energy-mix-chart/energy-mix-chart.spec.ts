import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnergyMixChart } from './energy-mix-chart';

describe('EnergyMixChart', () => {
  let component: EnergyMixChart;
  let fixture: ComponentFixture<EnergyMixChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnergyMixChart],
    }).compileComponents();

    fixture = TestBed.createComponent(EnergyMixChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
