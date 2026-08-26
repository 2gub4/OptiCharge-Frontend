import { Component, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer implements OnInit {
  protected readonly links: Array<[string, string, number]> = [
    ['Frontend', 'https://github.com/2gub4/OptiCharge-Frontend.git', 0], 
    ['Backend', 'https://github.com/2gub4/OptiCharge-Backend.git', 1],
    ['Data Source', 'https://api.carbonintensity.org.uk/', 2]
  ]
  
  protected currentYear: number | null = null;

  ngOnInit(): void {
    this.currentYear = new Date().getFullYear();
  }
}
