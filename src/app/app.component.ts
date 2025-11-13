import { Component } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {HeroesComponent} from "./components/heroes/heroes.component";
import {MessagesComponent} from "./components/messages/messages.component";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap' ;
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeroesComponent, MessagesComponent, RouterLink,NgbModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Tour des heros';
}

