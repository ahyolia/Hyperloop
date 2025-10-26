import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Ajout
import { ActivatedRoute } from '@angular/router';
import { DataService, Ligne, Classe } from '../data';

@Component({
  selector: 'app-itineraire',
  standalone: true,
  imports: [CommonModule, FormsModule], // Retire CarteTrajetComponent
  templateUrl: './itineraire.html',
  styleUrl: './itineraire.css'
})
export class Itineraire {
  depart = '';
  arrivee = '';
  date = '';
  classeId = '';
  lignes: Ligne[] = [];
  classes: Classe[] = [];
  trajets: any[] = [];
  meilleurTrajet: any | null = null;
  trajetSelectionne: any = null;
  allStops: string[] = [];

  constructor(private route: ActivatedRoute, private dataService: DataService) {
    this.route.queryParams.subscribe(params => {
      this.depart = params['depart'] || '';
      this.arrivee = params['arrivee'] || '';
      this.date = params['date'] || '';
      this.classeId = params['classe'] || '3'; // Par défaut 3ème classe
      this.loadData();
    });
  }

  loadData() {
    this.dataService.getLignes().subscribe(lignes => {
      this.lignes = lignes;
      // Récupère tous les arrêts uniques
      this.allStops = Array.from(new Set(lignes.flatMap(l => l.stops)));
      this.dataService.getClasses().subscribe(classes => {
        this.classes = classes;
        this.trajets = this.findTrajets();
        this.meilleurTrajet = this.getMeilleurTrajet();
        this.trajetSelectionne = this.meilleurTrajet;
      });
    });
  }

  findTrajets() {
    // Recherche des lignes qui contiennent le départ et l'arrivée
    return this.lignes
      .filter(ligne =>
        ligne.stops.includes(this.depart) && ligne.stops.includes(this.arrivee)
      )
      .map(ligne => {
        const departIndex = ligne.stops.indexOf(this.depart);
        const arriveeIndex = ligne.stops.indexOf(this.arrivee);
        const distance = Math.abs(arriveeIndex - departIndex) * (ligne.distance_km || 50); // 50km par tronçon si non précisé
        const classe = this.classes.find(c => c.id === this.classeId) || this.classes[2];
        const prix = Math.round((ligne.base_rate_per_km || 30) * distance * (classe.multiplier || 1)); // Prix arrondi
        const duree = Math.ceil(distance / 600); // Arrondi à l'heure supérieure
        return {
          ligne,
          classe,
          distance,
          prix,
          duree
        };
      });
  }

  getMeilleurTrajet() {
    // Le trajet le plus rapide = durée la plus courte
    if (this.trajets.length === 0) return null;
    return this.trajets.reduce((a, b) => (a.duree < b.duree ? a : b));
  }

  selectTrajet(trajet: any) {
    this.trajetSelectionne = trajet;
  }

  onFormSubmit() {
    this.trajets = this.findTrajets();
    this.meilleurTrajet = this.getMeilleurTrajet();
    this.trajetSelectionne = this.meilleurTrajet;
  }

  ngOnInit() {
    // Sélectionne le meilleur trajet par défaut
    this.trajetSelectionne = this.meilleurTrajet;
  }

  getArretsDirection(trajet: any): string[] {
    if (!trajet || !trajet.ligne) return [];
    const stops = trajet.ligne.stops;
    const departIdx = stops.indexOf(this.depart);
    const arriveeIdx = stops.indexOf(this.arrivee);
    if (departIdx === -1 || arriveeIdx === -1) return stops;
    // Sens normal ou inverse
    if (departIdx < arriveeIdx) {
      return stops.slice(departIdx, arriveeIdx + 1);
    } else {
      return stops.slice(arriveeIdx, departIdx + 1).reverse();
    }
  }
}
