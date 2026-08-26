import { Component, OnInit, inject, signal, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, catchError, map, finalize, timeout, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Subject, of } from 'rxjs';
import { EnergyMixChart } from './energy-mix-chart/energy-mix-chart';
import { ChargingForm } from './charging-form/charging-form';
import { ApiClientService } from '../../services/api-client-service';
import { LocalStorageService } from '../../services/local-storage-service';
import { EnergyMixPerDay } from '../../models/energy-mix-per-day';
import { TimeSlotInfo } from './time-slot-info/time-slot-info';
import { OptimalChargingTimeSlot } from '../../models/optimal-charging-time-slot';
import { DatePipe } from '@angular/common';

@Component({
  imports: [ EnergyMixChart, ChargingForm, TimeSlotInfo, DatePipe ],
  selector: 'app-homepage',
  styleUrl: './homepage.css',
  templateUrl: './homepage.html',
  standalone: true
})
export class Homepage implements OnInit {
  
  private readonly durationKey = 'chargingDuration';

  private apiService = inject(ApiClientService);
  private localStorage = inject(LocalStorageService);
  private destroyRef = inject(DestroyRef);

  protected chartData = signal<EnergyMixPerDay[] | null>(null);
  protected timeSlotData = signal<OptimalChargingTimeSlot | null>(null);

  protected isForecastLoading = signal<boolean>(false);
  protected isTimeSlotLoading = signal<boolean>(false);
  protected hasError = signal<boolean>(false);

  protected currentDuration = signal<number>(1);
  private durationChange$ = new Subject<number>();

  ngOnInit(): void {
    const storedDuration = this.localStorage.loadItem(this.durationKey);
    const parsedDuration = Number(storedDuration);
    if (storedDuration !== null && !Number.isNaN(parsedDuration) && parsedDuration > 0) {
      this.currentDuration.set(parsedDuration);
    } else {
      this.currentDuration.set(1);
      this.localStorage.saveItem(this.durationKey, 1);
    }
    this.getForecastData();
    this.durationChange$.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((duration) => {
        this.isTimeSlotLoading.set(true);
        this.hasError.set(false);
        return this.apiService.getOptimalChargingData(duration).pipe(
          map(data => this.mapChargingTimeResult(data)),
          timeout(5000),
          catchError(err => {
            console.error(err);
            this.hasError.set(true);
            return of(null);
          }),
          finalize(() => this.isTimeSlotLoading.set(false))
        );
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((mappedData) => {
      if (mappedData !== null) {
        this.timeSlotData.set(mappedData);
      }
    });
    this.durationChange$.next(this.currentDuration());
  }

  getForecastData(): void {
    if (this.isForecastLoading()) return;
    this.isForecastLoading.set(true);
    this.apiService.getGenerationMixForecastData()
      .pipe(
        map(data => this.mapForecastResult(data)),
        timeout(5000),
        finalize(() => this.isForecastLoading.set(false))
      )
      .subscribe({
        next: (mappedData) => this.chartData.set(mappedData),
        error: (err) => console.error(err)
      });
  }

  onDurationChange(newDuration: number): void {
    this.localStorage.saveItem(this.durationKey, newDuration);
    this.durationChange$.next(newDuration);
  }

  private mapForecastResult(apiResponse: any): EnergyMixPerDay[] {
    const datesArray = [
      apiResponse.dates.currentDayStart,
      apiResponse.dates.nextDay,
      apiResponse.dates.lastDay
    ];
    return datesArray.map((date: string, index: number) => {
      return new EnergyMixPerDay(date, apiResponse.dailyCleanEnergyPercentages[index], apiResponse.dailyPercentagesPerSource[index]);
    });
  }

  private mapChargingTimeResult(apiResponse: any): OptimalChargingTimeSlot {
    return new OptimalChargingTimeSlot(
      new Date(apiResponse.timeSlotStart),
      new Date(apiResponse.timeSlotEnd),
      apiResponse.averageCleanEnergyPerc
    );
  }
}