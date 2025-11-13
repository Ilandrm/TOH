import {Component, inject, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule} from "@angular/forms";
import {NgClass, NgForOf, NgIf, NgOptimizedImage, UpperCasePipe} from "@angular/common";
import {HeroInterface} from "../../data/HeroInterface";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {HeroService} from "../../services/hero.service";
import { ReactiveFormsModule } from '@angular/forms';
import {WeaponInterface} from "../../data/WeaponInterface";
import {WeaponServiceService} from "../../services/weapon-service.service";
import {NEVER} from "rxjs";

@Component({
  selector: 'app-hero-detail',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgForOf,
    UpperCasePipe,
    ReactiveFormsModule,
    NgClass,
    NgOptimizedImage,
    RouterLink
  ],
  templateUrl: './hero-detail.component.html',
  styleUrl: './hero-detail.component.css'
})
export class HeroDetailComponent implements OnInit  {
  @Input() hero?: HeroInterface;
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  id : string = "";
  pointInitial : number = 40
  point : number = 0;
  stats : number = 0;
  private statistiquesOfHero : number[] =[]
  noError :boolean = true
  creationMode : boolean = false
  constructor(private heroService: HeroService,private weaponService : WeaponServiceService){}
  weapons : WeaponInterface[] = []
  selectedWeaponId?: string;
  selectedWeaponInterface?: WeaponInterface
  images : string[] = []
  isSelected: { [key: string]: boolean } = {};
  ngOnInit() {
    if(this.router.url != '/heroes/new') {
      this.route.params.subscribe(params => {
        if (params['id']) {
          this.id = params['id'];
        }
      });
    }else{
      this.creationMode = true
    }
    this.initImages()
    if (!this.creationMode) {
      this.heroService.getHero(this.id).subscribe({
        next: value => {
          this.hero = value
          if (this.hero) {
            this.statistiquesOfHero = [this.hero.attack, this.hero.degat, this.hero.esquive, this.hero.life];
          }
          if(this.hero?.weaponId) {
            this.weaponService.getWeapon(this.hero.weaponId).subscribe({next: value => {
                this.selectedWeaponId = value?.id
                this.selectedWeaponInterface = value
                if(this.hero && value) {
                  this.hero.attack -= value?.attack
                  this.hero.esquive -= value?.esquive
                  this.hero.degat -= value?.degat
                  this.hero.life -= value?.life
                }
                this.images.forEach((image : string)=>{
                  this.isSelected[image] = this.hero?.image === image
                })
              }})
          }
        }
      });
    }else{
      this.point = this.pointInitial
      this.hero = {name:"",attack:0,esquive:0,life:0,degat:0,id:"",ref:0,weaponId:"",isFav:false,image:""}
    }
    this.getWeapons()
  }
  getWeapons(){
    this.weaponService.getWeapons().subscribe((weapons)=>this.weapons = weapons)
  }
  setWeapon(){
    if(this.hero) {
      this.hero.weaponId = this.selectedWeaponId
    }
    this.weapons.forEach((weapon : WeaponInterface)=>{
      if(weapon.id == this.selectedWeaponId){
        this.selectedWeaponInterface = weapon
      }
    })
  }
  initImages(){
    this.images = [
      "mask1.png",
      "mask2.png",
      "mask3.png",
      "mask4.png",
      "mask5.png",
      "mask6.png",
      "mask7.png",
      "mask8.png",
      "mask9.png"
    ]
  }
  imageSelect(imageSelected : string){
    this.images.forEach((image : string)=>{
      this.isSelected[image] = false
    })
    this.isSelected[imageSelected] = true
  }
  assignImage(){
    let imageSelect = ""
    this.images.forEach((image : string)=>{
      if(this.isSelected[image]){
        imageSelect = image
      }
    })
    if(this.hero) {
      this.hero.image = imageSelect
    }
  }
  changeRepart(): void {
    if (this.hero && this.selectedWeaponInterface) {
      this.stats = Number(this.hero.attack) + Number(this.hero.esquive) + Number(this.hero.degat) + Number(this.hero.life);
      this.statistiquesOfHero = [Number(this.hero.attack) + this.selectedWeaponInterface?.attack, Number(this.hero.degat)+this.selectedWeaponInterface?.degat,
        Number(this.hero.esquive) + this.selectedWeaponInterface?.esquive, Number(this.hero.life) + this.selectedWeaponInterface?.life];
    }
    this.statistiquesOfHero.forEach((stat)=>{
      if(stat > 37){
        stat = 37
      }
    })
    this.point = this.pointInitial - this.stats;

  }
  verifRepart(): boolean{
    let valid : boolean = true
    this.statistiquesOfHero.forEach((statistiqueOfHero)=>{
      if(statistiqueOfHero <1 || this.point < 0 || statistiqueOfHero > 37){
        valid = false
      }
    })
    return valid
  }
  delete(){
    let favoris = []
    if(localStorage.getItem('favoris') && localStorage.getItem('favoris')?.length !== 0) {
       favoris = JSON.parse(localStorage.getItem('favoris') as string)
        if(favoris.includes(this.hero?.id)){
          favoris.splice(favoris.indexOf(this.hero?.id),1)
          localStorage.setItem('favoris',JSON.stringify(favoris))
        }
    }
    this.heroService.deleteHero(this.hero).then(() => {
      this.router.navigate(['heroes']);
    })
  }
  addWeaponStat(){
    if(this.selectedWeaponInterface && this.hero){
      this.hero.attack = this.hero?.attack + this.selectedWeaponInterface.attack
      this.hero.esquive = this.hero?.esquive + this.selectedWeaponInterface.esquive
      this.hero.degat = this.hero?.degat + this.selectedWeaponInterface.degat
      this.hero.life = this.hero?.life + this.selectedWeaponInterface.life

    }
  }
  save() : void {
      if (this.verifRepart()) {
        this.assignImage()
        this.addWeaponStat()
        if (!this.creationMode) {
          this.heroService.updateHero(this.hero).then(() => {
            this.router.navigate(['heroes']);
            this.noError = true
          })
        }else {
          this.heroService.createHero(this.hero).then(() => {
            this.router.navigate(['heroes']);
            this.noError = true
          })
        }
      } else {
        this.noError = false
      }
    }
  back(): void {
    this.router.navigate(['heroes']);
  }
  goToWeapon(){
    this.router.navigate(['weapons/'+this.selectedWeaponInterface?.id]);
  }
  updateStat(stat: keyof HeroInterface, amount: number): void {
    if(this.hero) {
      // @ts-ignore
      this.hero[stat] = (Number(this.hero[stat]) + Number(amount));
      this.changeRepart()
    }
  }

  less(stat: keyof HeroInterface): void {
    // @ts-ignore
    if(this.hero[stat] - 5 > 0) {
      this.updateStat(stat, -5);
    }
  }

  more(stat: keyof HeroInterface): void {
    // @ts-ignore
    if(this.point > 0 && this.hero[stat] + 5 < 37) {
      this.updateStat(stat, 5);
    }
  }

  protected readonly HeroService = HeroService;
}
