import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { OptimalChargingTimeSlot } from '../../../models/optimal-charging-time-slot';

@Component({
  imports: [DatePipe],
  selector: 'app-time-slot-info',
  standalone: true,
  styles: [`
    .charging-analysis-result {
      margin-top: 3.4rem;
    }
  `],
  template: `
    @if (suggestedChargingTime(); as timeSlot) {
      <div class="charging-analysis-result">
        <p>Start charging: {{ timeSlot.suggestedChargingStart | date:'HH:mm dd:MM:yyyy' }}</p>
        <p>Stop charging:  {{ timeSlot.suggestedChargingEnd | date:'HH:mm dd:MM:yyyy' }}</p>
        <p>Average clean energy percentage: <span style="font-size: larger; color: rgb(74, 191, 121)">{{ timeSlot.cleanEnergyPercentage }}%</span></p>
      </div>
    }
  `,
})
export class TimeSlotInfo {
  suggestedChargingTime = input<OptimalChargingTimeSlot | null>(null);
}