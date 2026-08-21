import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class LocalStorageService {
    private readonly platformId = inject(PLATFORM_ID);
    private readonly isBrowser = isPlatformBrowser(this.platformId);

    saveItem(key: string, value: any): void {
        if (this.isBrowser) {
            localStorage.setItem(key, value.toString());
        }
    }

    loadItem(key: string, defaultVal: any): any {
        if (!this.isBrowser) return;
        const item = localStorage.getItem(key)
        return item ? item : defaultVal;
    }

}