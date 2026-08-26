import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root'})
export class ApiClientService {
    constructor(private httpClient: HttpClient) { }

    private readonly apiBaseUrl: string = 'http://localhost:5011/api/';

    getGenerationMixForecastData(): Observable<any> {
        return this.httpClient.get<any>(`${this.apiBaseUrl}forecast`, { 
            headers: new HttpHeaders({
                'X-Target-Timestamp': new Date().toISOString(),
                'X-Timezone-Offset': new Date().getTimezoneOffset().toString()
            }) 
        });
    }

    getOptimalChargingData(chargingDuration: number) : Observable<any> {
        return this.httpClient.get<any>(`${this.apiBaseUrl}optimal-charging-time-slot`, { 
            headers: new HttpHeaders({
                'X-Target-Timestamp': new Date().toISOString(),
                'X-Timezone-Offset': new Date().getTimezoneOffset().toString(),
                'X-Time-Slot-Hours': chargingDuration.toString()
            }) 
        });
    }
}

//"biomass", "hydro", "nuclear", "solar", "wind"