import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  protected links: Array<[string, string]> = [['Data Source', 'https://api.carbonintensity.org.uk/'], ['Codebase - Frontend', ''], ['Codebase - Backend', '']]
}
