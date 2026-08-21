import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-not-found',
  template: `
  <div class="not-found-container">
    <h1 style="font-size: 2.25rem; font-weight: 600;">Error 404</h1>
    <p style=" font-size: 1.4rem; font-weight: 200; margin-top: 0.6rem;">Oops... The page has not been found.</p>
  </div>`
})
export class NotFound {}
