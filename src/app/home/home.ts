import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService, Classe, Ligne } from '../data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  depart = '';
  arrivee = '';
  date = '';
  classeId = '';
  allStops: string[] = [];
  classes: Classe[] = [];
  actualites: any[] = []; // Ajout

  constructor(private router: Router, private dataService: DataService) {
    this.dataService.getLignes().subscribe((lignes: Ligne[]) => {
      this.allStops = Array.from(new Set(lignes.flatMap(l => l.stops)));
    });
    this.dataService.getClasses().subscribe((classes: Classe[]) => {
      this.classes = classes;
    });
    this.dataService.getActualites().subscribe((actus: any[]) => { // Ajout
      this.actualites = actus;
    });
  }

  onSearch() {
    this.router.navigate(['/itineraire'], {
      queryParams: {
        depart: this.depart,
        arrivee: this.arrivee,
        date: this.date,
        classe: this.classeId
      }
    });
  }
}
