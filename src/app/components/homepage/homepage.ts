import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { EnergyMixChart } from './energy-mix-chart/energy-mix-chart';
import { ChargingForm } from './charging-form/charging-form';
import { ApiClientService } from '../../services/api-client-service';
import { finalize, timeout } from 'rxjs/operators';

@Component({
  imports: [ EnergyMixChart, ChargingForm ],
  selector: 'app-homepage',
  styleUrl: './homepage.css',
  templateUrl: './homepage.html',
})
export class Homepage {
  private apiService = inject(ApiClientService);
  private cdr = inject(ChangeDetectorRef);
  its = Array.from(Array(3).keys());
  protected apiResult: string | null = null;
  protected isLoading: boolean = false;
  protected hasError: boolean = false;

  getForecastData() {
    if (this.isLoading) return;

    this.isLoading = true;
    this.hasError = false;
    this.apiResult = null;
    this.cdr.detectChanges();

    this.apiService.getGenerationMixForecastData()
      .pipe(
        timeout(5000),
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (data) => {
          this.apiResult = JSON.stringify(data);
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.hasError = true;
          this.cdr.detectChanges();
        }
      });
  }
}