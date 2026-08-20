import { Component, inject, signal, ElementRef, ViewChild, AfterViewInit, HostListener, WritableSignal } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  imports: [ RouterLink, RouterLinkActive ],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements AfterViewInit {
  @ViewChild('linksContainer') linksContainer!: ElementRef<HTMLElement>;
  @ViewChild('userPanelContainer') userPanelContainer!: ElementRef<HTMLElement>;
  
  protected router: Router = inject(Router);

  linksGliderLeft = signal<number>(0);
  linksGliderWidth = signal<number>(0);

  userPanelGliderLeft = signal<number>(0);
  userPanelGliderWidth = signal<number>(0);

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      setTimeout(() => this.calculateGliders(), 100);
    });
  }
  
  ngAfterViewInit(): void {
    setTimeout(() => this.calculateGliders(), 100);
  }

  private calculateGliders(): void {
    this.updateGlider(this.linksContainer?.nativeElement, this.linksGliderLeft, this.linksGliderWidth);
    this.updateGlider(this.userPanelContainer?.nativeElement, this.userPanelGliderLeft, this.userPanelGliderWidth);
  }

  private updateGlider(container: HTMLElement | undefined, leftSignal: WritableSignal<number>, widthSignal: WritableSignal<number>): void {
    if (!container) return;
    const activeBtn = container.querySelector('.active') as HTMLElement;
    if (activeBtn) {
      leftSignal.set(activeBtn.offsetLeft);
      widthSignal.set(activeBtn.offsetWidth);
    } else {
      widthSignal.set(0);
    }
  }
}