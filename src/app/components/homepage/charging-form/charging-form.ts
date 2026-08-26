import { Component, model, output, computed } from '@angular/core';

@Component({
  selector: 'app-charging-form',
  styleUrl: './charging-form.css',
  templateUrl: './charging-form.html',
  standalone: true
})
export class ChargingForm {
  protected readonly options = [ 1, 2, 3, 4, 5, 6 ];
  
  duration = model<number>(1);
  calculate = output<void>();

  protected currentIndex = computed(() => {
    const index = this.options.indexOf(Number(this.duration()));
    return index !== -1 ? index : 0;
  });

  prev(): void {
    const idx = this.currentIndex();
    if (idx > 0) {
      this.duration.set(this.options[idx - 1]);
    }
  }

  next(): void {
    const idx = this.currentIndex();
    if (idx < this.options.length - 1) {
      this.duration.set(this.options[idx + 1]);
    }
  }

  onSubmit(): void {
    this.calculate.emit();
  }
}