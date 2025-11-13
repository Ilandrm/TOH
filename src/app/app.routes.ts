import { Routes } from '@angular/router';
import {HeroesComponent} from "./components/heroes/heroes.component";
import {DashboardComponent} from "./components/dashboard/dashboard.component";
import {HeroDetailComponent} from "./components/hero-detail/hero-detail.component";
import {WeaponComponentComponent} from "./components/weapon-component/weapon-component.component";
import {WeaponDetailsComponent} from "./components/weapon-details/weapon-details.component";
export const routes: Routes = [
  { path: 'heroes', component: HeroesComponent, children :[
      {path: 'heroes/new', component: HeroDetailComponent },
    ]},
  {path: 'heroes/:id', component: HeroDetailComponent },
  {path: 'dashboard', component: DashboardComponent },
  {path: 'weapon', component: WeaponComponentComponent, children:[
      {path: 'weapon/new', component: WeaponDetailsComponent },
    ] },
  {path: 'weapon/:id', component: WeaponDetailsComponent },


];
