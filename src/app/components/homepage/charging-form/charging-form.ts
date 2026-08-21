import { Component, Output, EventEmitter } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ ReactiveFormsModule ],
  selector: 'app-charging-form',
  styleUrl: './charging-form.css',
  templateUrl: './charging-form.html',
  standalone: true
})
export class ChargingForm {
  protected readonly options = [ 1, 2, 3, 4, 5, 6 ];
  protected currentIndex = 0;
  
  protected chargingDurationHours = new FormControl<number>(this.options[this.currentIndex], { nonNullable: true });

  @Output() durationSelected = new EventEmitter<number>();

  prev(): void {
    if (!this.isFirst()) {
      this.currentIndex--;
      this.updateControl();
    }
  }

  next(): void {
    if (!this.isLast()) {
      this.currentIndex++;
      this.updateControl();
    }
  }

  isFirst(): boolean {
    return this.currentIndex === 0;
  }

  isLast(): boolean {
    return this.currentIndex === this.options.length - 1;
  }

  updateControl(): void {
    this.chargingDurationHours.setValue(this.options[this.currentIndex]);
  }

  onSubmit(): void {
    this.durationSelected.emit(this.chargingDurationHours.value);
  }
}