import { Component, AfterViewInit, Input, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
import { DataService, Horaire, Ligne } from '../data';
import * as L from 'leaflet';

@Component({
  selector: 'app-horaires',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './horaires.html',
  styleUrl: './horaires.css'
})
export class Horaires {
  horaires: Horaire[] = [];
  lignes: Ligne[] = []; // <-- Ajout lignes
  selectedCity: string = '';
  tab: 'depart' | 'arrivee' = 'depart';

  constructor(private dataService: DataService) {
    this.dataService.getHoraires().subscribe(data => {
      this.horaires = data;
    });
    this.dataService.getLignes().subscribe(data => {
      this.lignes = data;
    });
  }

  getDepartures(city: string) {
    const found = this.horaires.find(h => h.city === city);
    return found ? found.departures : [];
  }

  getDestination(lineId: string, city: string): string {
    const ligne = this.lignes.find((l: Ligne) => l.id === lineId);
    if (!ligne) return '';
    const idx = ligne.stops.indexOf(city);
    return idx < ligne.stops.length - 1 ? ligne.stops[ligne.stops.length - 1] : ligne.stops[0];
  }

  getOrigin(lineId: string, city: string): string {
    const ligne = this.lignes.find((l: Ligne) => l.id === lineId);
    if (!ligne) return '';
    const idx = ligne.stops.indexOf(city);
    return idx > 0 ? ligne.stops[0] : ligne.stops[ligne.stops.length - 1];
  }

  getArrivals(city: string) {
    // Filtrer les horaires où la ville est une arrivée
    return this.horaires
      .filter(h => h.city !== city)
      .flatMap(h => h.departures
        .filter(dep => dep.lineId && this.lignes.find((l: Ligne) => l.id === dep.lineId)?.stops.includes(city))
        .map(dep => ({
          ...dep,
          from: h.city
        }))
      );
  }
}

// Exemple de base pour afficher une carte avec des stops
@Component({
  selector: 'app-carte-trajet',
  template: `<div #mapContainer style="height: 400px; width: 100%;"></div>`
})
export class CarteTrajetComponent implements AfterViewInit {
  @Input() stops: string[] = [];
  @Input() coordinates: [number, number][] = [];
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;
  map: any;

  ngAfterViewInit() {
    if (this.map) return;
    this.map = L.map(this.mapContainer.nativeElement).setView([-21.5, 165.5], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.coordinates.forEach((coord, idx) => {
      L.marker(coord).addTo(this.map).bindPopup(this.stops[idx]);
    });

    if (this.coordinates.length > 1) {
      L.polyline(this.coordinates, { color: 'blue' }).addTo(this.map);
    }
  }
}
