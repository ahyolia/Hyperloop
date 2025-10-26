import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ligne {
  id: string;
  name: string;
  distance_km: number;
  base_rate_per_km: number;
  stops: string[];
}

export interface Classe {
  id: string;
  name: string;
  description: string;
  multiplier: number;
  image: string;
}

export interface Horaire {
  city: string;
  departures: { lineId: string; time: string }[];
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private jsonUrl = '/'; // Adjust the path as necessary

  constructor(private http: HttpClient) {}

  getLignes(): Observable<Ligne[]> {
    return this.http.get<Ligne[]>('/lignes.json');
  }

  getClasses(): Observable<Classe[]> {
    return this.http.get<Classe[]>('/classes.json');
  }

  getHoraires(): Observable<Horaire[]> {
    return this.http.get<Horaire[]>('/horaires.json');
  }

  getActualites() {
    return this.http.get<any[]>('/actualites.json');
  }
}
