import { Component, ViewChild, ElementRef, OnDestroy, Input, afterNextRender, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Chart, ChartConfiguration, registerables } from 'chart.js/auto';
import { EnergyMixPerDay } from '../../../models/energy-mix-per-day';

Chart.register(...registerables);

@Component({
  selector: 'app-energy-mix-chart',
  styles: [`
    :host {
      display: block;
      
      .chart-plus-desc {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }
      
      .canvas-container {
        position: relative;
        height: 150px;
        width: 150px;
      }
      
      .chart-plus-desc p {
        margin: 0;
        font-weight: 500;
        font-size: 1rem;
      }

      .chart-info {
        display: flex;
        flex-direction: column;
        text-align: center;
        justify-content: center;
        gap: 0.625rem;
      }

    }`],
  template: `
    <div class="chart-plus-desc">
      <div class="chart-container">
        <canvas #chartCanvas></canvas>
      </div>
      <div class="chart-info">
        <p style="margin-bottom: 0.25rem">{{ date | date:'dd.MM.yyyy' }}</p>
        <p style="font-size: 1.4rem; font-weight: 500; color: rgba(72, 184, 116, 1);">
          {{cleanEnergyPercentage}}%
          <span style="font-size: 1rem; font-weight: 300;">clean energy</span>
        </p>
      </div>
    </div>
  `,
  imports: [ DatePipe ]
})
export class EnergyMixChart implements OnDestroy {
  @ViewChild('chartCanvas') canv!: ElementRef<HTMLCanvasElement>
  @Input() energyMixPerDay!: EnergyMixPerDay;

  private readonly energyColorMap: Record<string, string> = {
    'Biomass': '#27AE60',
    'Coal': '#2C3E50',
    'Imports': '#95A5A6',
    'Gas': '#A67C52',
    'Nuclear': '#2980B9',
    'Other': '#7F8C8D',
    'Hydro': '#3498DB',
    'Solar': '#1ABC9C',
    'Wind': '#76D7C4'
  };

  chart: Chart | undefined;
  date: string = '';
  labels: string[] = [];
  percentages: number[] = [];
  cleanEnergyPercentage: number = 0;

  constructor() {
    afterNextRender(() => this.buildChart());
  }
  
  ngOnInit() {
    this.date = this.energyMixPerDay.date;
    this.cleanEnergyPercentage = this.energyMixPerDay.cleanEnergyPercentage;
    this.labels = this.energyMixPerDay.getFuelLabels().map(label => String(label[0].toUpperCase() + label.slice(1)));
    this.percentages = this.energyMixPerDay.getFuelPercentages();

  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  buildChart() {
    const ctx = this.canv.nativeElement.getContext('2d');
    if (!ctx) return;
    const config: ChartConfiguration = {
      type: 'pie',
      data: {
        labels: this.labels,
        datasets: [{
          label: `Percentage`,
          data: this.percentages,
          backgroundColor: this.mapColorsToLabels(this.labels)/*Object.values(this.energyColorMap)*/,
          borderColor: 'white',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        }
      }
    };
    this.chart = new Chart(ctx, config);
  }

  mapColorsToLabels(labels: string[]): string[] {
    return labels.map(label => this.energyColorMap[label] || '#000000');
  } 
}
