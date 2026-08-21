import { Component, ViewChild, ElementRef, OnDestroy, afterNextRender } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js/auto';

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
        <p style="margin-bottom: 0.25rem">{{date}}</p>
        <p style="font-size: 1.4rem; font-weight: 500; color: var(--green-gradient);">{{perc}}%</p>
        <span style="font-size: 0.75rem; font-weight: 300;">Clean energy percentage</span>
      </div>
    </div>
  `,
})
export class EnergyMixChart implements OnDestroy {
  @ViewChild('chartCanvas') canv!: ElementRef<HTMLCanvasElement>

  private readonly energyMixChartColors: string[] = [
    '#FF5733',
    '#33FF57',
    '#3357FF',
    'rgb(241, 196, 15)',
    'rgb(155, 89, 182)',
    '#1ABC9C',
    'rgb(230, 126, 34)',
    '#E74C3C',
    'rgb(52, 73, 94)'
  ];

  chart: Chart | undefined;
  date: string = '2026-08-20';
  labels: string[] = [];
  data: number[] = [];
  perc: number = 67.69;

  constructor() {
    afterNextRender(() => this.buildChart());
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
        labels: ['a', 'b', 'c', 'd', 'e', 'f'],
        datasets: [{
          label: `Percentage`,
          data: [11, 33, 21, 9, 2, 23],
          backgroundColor: ['red', 'green', 'blue', 'yellow', 'pink', 'orange'],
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

}
