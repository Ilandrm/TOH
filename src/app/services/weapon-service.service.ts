import { Injectable } from '@angular/core';
import {map, Observable} from "rxjs";
import {addDoc, collection, collectionData, deleteDoc, doc, Firestore, updateDoc} from "@angular/fire/firestore";
import {HeroInterface} from "../data/HeroInterface";
import {WeaponInterface} from "../data/WeaponInterface";
import {HeroService} from "./hero.service";

@Injectable({
  providedIn: 'root'
})
export class WeaponServiceService {
  private static url = '2';

  constructor(private firestore: Firestore, private heroService :  HeroService) {
  }

  getWeapons(): Observable<WeaponInterface[]> {
    const weaponCollection = collection(this.firestore, WeaponServiceService.url);
    return collectionData(weaponCollection, {idField: 'id'}) as Observable<WeaponInterface[]>;
  }

  getWeapon(id: string): Observable<WeaponInterface | undefined> {
    return this.getWeapons().pipe(
      map(weapons => weapons.find(weapon => weapon.id === id))
    );
  }

  updateWeapon(weapon: any) {
    const weaponDocument = doc(this.firestore, WeaponServiceService.url + "/" + weapon.id);
    return updateDoc(weaponDocument, weapon)

  }

  deleteWeapon(weapon: any) {
    const weaponDocument = doc(this.firestore, WeaponServiceService.url + "/" + weapon.id);
    return deleteDoc(weaponDocument)

  }

  maxRef(): number {
    let weaponsList: WeaponInterface[] = []
    this.getWeapons()
      .subscribe(weapons => weaponsList = weapons);
    return weaponsList.length + 1
  }

  async createWeapon(weapon: any) {
    const newWeaponDocument = await addDoc(collection(this.firestore, WeaponServiceService.url), {
      name: weapon.name,
      attack: weapon.attack,
      esquive: weapon.esquive,
      degat: weapon.degat,
      life: weapon.life,
      ref: this.maxRef() + 1,
      image: weapon.image
    });
    return newWeaponDocument
  }
  getHeroForWeapon(weaponId: string): Observable<HeroInterface[]>{
      return this.heroService.getHeroes().pipe(
        map((heroes: HeroInterface[]) => heroes.filter(hero => hero.weaponId === weaponId))
      );
  }
}
