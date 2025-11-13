import {Component, inject, OnInit} from '@angular/core';
import {NgFor, NgIf, NgOptimizedImage, UpperCasePipe} from "@angular/common";
import {HeroInterface} from "../../data/HeroInterface";
import {ActivatedRoute, Router} from "@angular/router";
import {HeroService} from "../../services/hero.service";
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor, NgIf, NgOptimizedImage],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{
  private router = inject(Router);
  heroes : HeroInterface[] = []
  hasFavorite : boolean = false
  constructor(private heroService: HeroService) {}
  ngOnInit() {
    this.heroService.getHeroes()
      .subscribe({
        next : value=>{
          if(localStorage.getItem('favoris') && localStorage.getItem('favoris')?.length !=0) {
            this.hasFavorite = true
            let favoris: string[] = JSON.parse(localStorage.getItem('favoris') as string)
            favoris.forEach((id : string)=>{
              this.heroes.push(this.getHero(value,id))
            })
          }
        }
      })

  }
  getHero(heroes : HeroInterface[],idDoc : string){
    let heroFind :any= ''
    heroes.forEach((hero : HeroInterface)=>{
      if(hero.id === idDoc){
        heroFind = hero
      }
    })
    return heroFind
  }
  details(id:string){
    this.router.navigate(['/heroes/'+id]);
  }
}
