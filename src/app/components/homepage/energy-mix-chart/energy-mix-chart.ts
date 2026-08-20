import { Component, ViewChild, ElementRef, OnDestroy, afterNextRender } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js/auto';

Chart.register(...registerables);

@Component({
  selector: 'app-energy-mix-chart',
  styleUrl: './energy-mix-chart.css',
  templateUrl: './energy-mix-chart.html',
})
export class EnergyMixChart implements OnDestroy {
  @ViewChild('chartCanvas') canv!: ElementRef<HTMLCanvasElement>

  chart: Chart | undefined;
  date: string = '2026-08-20';
  labels: string[] = [];
  data: number[] = [];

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
        labels: ['a', 'b', 'c'],
        datasets: [{
          label: `perc`,
          data: [21, 33, 46],
          backgroundColor: ['red', 'green','blue'],
          borderColor: 'white',
          borderWidth: 2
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
