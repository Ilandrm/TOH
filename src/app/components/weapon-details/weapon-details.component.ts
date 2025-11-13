import {Component, inject, Input, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormsModule, Validators} from "@angular/forms";
import {NgClass, NgForOf, NgIf, NgOptimizedImage, UpperCasePipe} from "@angular/common";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import { ReactiveFormsModule } from '@angular/forms';
import {WeaponServiceService} from "../../services/weapon-service.service";
import {WeaponInterface} from "../../data/WeaponInterface";
import {weaponValidator} from "../../services/validator.service";
import {HeroInterface} from "../../data/HeroInterface";

@Component({
  selector: 'app-weapon-details',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    UpperCasePipe,
    ReactiveFormsModule,
    NgForOf,
    NgOptimizedImage,
    NgClass,
    RouterLink
  ],
  templateUrl: './weapon-details.component.html',
  styleUrl: './weapon-details.component.css'
})
export class WeaponDetailsComponent implements OnInit  {
  @Input() weapon?: WeaponInterface;
  weaponForm = new FormGroup({
      name: new FormControl('',Validators.compose([
        Validators.required, Validators.minLength(3)])),
      attaque: new FormControl(0, Validators.compose([
        Validators.required, Validators.min(-5),Validators.max(5)])),
      esquive: new FormControl(0, Validators.compose([
        Validators.required, Validators.min(-5),Validators.max(5)])),
      degats: new FormControl(0, Validators.compose([
        Validators.required, Validators.min(-5),Validators.max(5)])),
      life: new FormControl(0, Validators.compose([
        Validators.required, Validators.min(-5),Validators.max(5)])),
    }, { validators: weaponValidator });

  heroForWeapon : HeroInterface[] = []
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  id : string = "";
  pointInitial : number = 40
  point : number = 0;
  creationMode : boolean = false
  images : string[] = []
  isSelected: { [key: string]: boolean } = {};
  constructor(private weaponService: WeaponServiceService,fb:FormBuilder){
  }

  ngOnInit() {
    if(this.router.url != '/weapon/new') {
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
      this.weaponService.getWeapon(this.id).subscribe({
        next: value  => {
            this.weapon = value
          this.weaponForm.patchValue({
            name: this.weapon?.name,
            attaque: this.weapon?.attack,
            esquive: this.weapon?.esquive,
            degats: this.weapon?.degat,
            life: this.weapon?.life
          })
          this.images.forEach((image : string)=>{
            this.isSelected[image] = this.weapon?.image === image
          })
        }
      });
     this.weaponService.getHeroForWeapon(this.id).subscribe((value)=>  this.heroForWeapon = value)

    }else{
      this.weapon = {name:"",attack:0,esquive:0,life:0,degat:0,id:"",ref:0,image:""}
    }
    this.point = this.pointInitial
  }
  initImages(){
    this.images = [
      "c-shuriken.png",
      "d-axe.png",
      "d-sword.png",
      "dague.png",
      "Hache.png",
      "machete.png",
      "sword.png",
      "spears.png",
      "shuriken.png",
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
    if(this.weapon) {
      this.weapon.image = imageSelect
    }
  }
  delete(){
    this.weaponService.deleteWeapon(this.weapon).then(() => {
      this.router.navigate(['weapon']);
    })
  }
  save() : void {
    if (this.weaponForm.valid) {
      if(this.weapon) {
        this.assignImage()
        this.weapon.name = this.weaponForm.value.name || ""
        this.weapon.attack = this.weaponForm.value.attaque || 0
        this.weapon.esquive = this.weaponForm.value.esquive || 0
        this.weapon.degat = this.weaponForm.value.degats || 0
        this.weapon.life = this.weaponForm.value.life || 0
      }
        if (!this.creationMode) {
          this.weaponService.updateWeapon(this.weapon).then(() => {
            this.router.navigate(['weapon']);
          })
        } else {
          this.weaponService.createWeapon(this.weapon).then(() => {
            this.router.navigate(['weapon']);
          })
        }
      }
    }
  back(): void {
    this.router.navigate(['weapon']);
  }
  updateStat(stat: string, amount: number): void {
    const currentValue = this.weaponForm.get(stat)?.value || 0;
    this.weaponForm.patchValue({ [stat]: Number(currentValue) + Number(amount) });
  }

  less(stat: string): void {
    this.updateStat(stat, -5);
  }

  more(stat: string): void {
    this.updateStat(stat, 5);
  }
}
