import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Classes } from './classes/classes';
import { Horaires } from './horaires/horaires';
import { Itineraire } from './itineraire/itineraire';


export const routes: Routes = [
    { path: '', component: Home },
    { path: 'classes', component: Classes },
    { path: 'horaires', component: Horaires },
    { path: 'itineraire', component: Itineraire }
];
