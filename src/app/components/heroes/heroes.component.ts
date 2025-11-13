import {Component, inject, OnInit} from '@angular/core';
import{HeroInterface} from "../../data/HeroInterface";
import {NgClass, NgForOf, NgIf, NgOptimizedImage, UpperCasePipe} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {HeroDetailComponent} from "../hero-detail/hero-detail.component";
import {HeroService} from "../../services/hero.service";
import {MessageService} from "../../services/message.service";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [
    UpperCasePipe,
    FormsModule,
    NgForOf,
    NgIf,
    HeroDetailComponent,
    RouterLink,
    NgClass,
    NgOptimizedImage
  ],
  templateUrl: './heroes.component.html',
  styleUrl: './heroes.component.css'
})
export class HeroesComponent implements OnInit{
  private router = inject(Router);
  heroes : HeroInterface[] = []
  filter: keyof HeroInterface = 'attack';
  constructor(private heroService: HeroService,private messageService: MessageService) {
  }
  ngOnInit(): void {
    this.getHeroes();
  }
  getHeroes(): void {
    let favoris :string[] = []
    if(localStorage.getItem('favoris')) {
      favoris = JSON.parse(localStorage.getItem('favoris') as string)
    }
    this.heroService.getHeroes()
      .subscribe({
        next : value => {
          value.forEach((hero : HeroInterface)=>{
              hero.isFav = favoris.includes(hero.id)
          })
          this.heroes = value
          this.activeFilter()
        }
      });
  }

  activeFilter() {
    this.heroes  = this.heroes.sort((a : any, b : any) => {
        return (b[this.filter] - a[this.filter]) ;
    });
  }
  addFav(hero : HeroInterface) {
    let favoris = localStorage.getItem('favoris');

    if (!favoris) {
      localStorage.setItem('favoris', JSON.stringify([]));
      favoris = '[]';
    }
    const favorisArray: string[] = JSON.parse(favoris);

    if (!favorisArray.includes(hero.id)) {
      favorisArray.push(hero.id);
      localStorage.setItem('favoris', JSON.stringify(favorisArray));
      hero.isFav =true
    }else{
      const index = favorisArray.indexOf(hero.id);
      if (index > -1) {
        favorisArray.splice(index, 1);
        localStorage.setItem('favoris', JSON.stringify(favorisArray));
        hero.isFav = false;
        console.log(`Héros ${hero.id} retiré des favoris.`);
      }
    }
  }
}
