import {Component, inject, OnInit} from '@angular/core';
import {NgForOf, NgIf, NgOptimizedImage} from "@angular/common";
import {Router, RouterLink} from "@angular/router";
import {HeroInterface} from "../../data/HeroInterface";
import {HeroService} from "../../services/hero.service";
import {MessageService} from "../../services/message.service";
import {WeaponInterface} from "../../data/WeaponInterface";
import {WeaponServiceService} from "../../services/weapon-service.service";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-weapon-component',
  standalone: true,
  imports: [
    NgForOf,
    RouterLink,
    NgOptimizedImage,
    NgIf,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './weapon-component.component.html',
  styleUrl: './weapon-component.component.css'
})
export class WeaponComponentComponent implements OnInit{
  private router = inject(Router);
  weapons : WeaponInterface[] = []
  filter : keyof WeaponInterface = 'attack'
  constructor(private weaponService: WeaponServiceService,private messageService: MessageService) {
  }
  ngOnInit(): void {
    this.getWeapons();
  }
  activeFilter() {
    this.weapons  = this.weapons.sort((a : any, b : any) => {
      return (b[this.filter] - a[this.filter]) ;
    });
    console.log(this.filter)
  }
  getWeapons(): void {
    this.weaponService.getWeapons()
      .subscribe(weaponsFirebase => this.weapons = weaponsFirebase);
  }
}
