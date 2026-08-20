import { Component } from '@angular/core';
import { EnergyMixChart } from './energy-mix-chart/energy-mix-chart';

@Component({
  imports: [ EnergyMixChart ],
  selector: 'app-homepage',
  styleUrl: './homepage.css',
  templateUrl: './homepage.html',
})
export class Homepage {
  
}
