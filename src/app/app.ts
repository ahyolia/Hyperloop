import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataService, Ligne, Classe, Horaire } from './data';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [RouterOutlet, FormsModule]
})
export class App implements OnInit {
  title = 'Hyperloop';
  lignes: Ligne[] = [];
  classes: Classe[] = [];
  horaires: Horaire[] = [];
  selectedLang = 'fr';

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getLignes().subscribe(data => {
      this.lignes = data;
      console.log('Lignes:', data);
    });

    this.dataService.getClasses().subscribe(data => {
      this.classes = data;
      console.log('Classes:', data);
    });

    this.dataService.getHoraires().subscribe(data => {
      this.horaires = data;
      console.log('Horaires:', data);
    });
  }

  changeLang(lang: string) {
    // Pour Angular i18n natif, recharge la page avec le locale :
    window.location.pathname = '/' + lang + '/';
  }
}
