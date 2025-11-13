import { Injectable } from '@angular/core';
import {HeroInterface} from "../data/HeroInterface";
import {map, Observable} from "rxjs";
import { MessageService } from './message.service';
import {addDoc, collection, collectionData, deleteDoc, doc, Firestore, updateDoc} from "@angular/fire/firestore";
import {HeroesComponent} from "../components/heroes/heroes.component";
@Injectable({
  providedIn: 'root'
})
export class HeroService {
  private static url = '1';

  getHeroes(): Observable<HeroInterface[]> {
    const heroCollection = collection(this.firestore, HeroService.url);
    return collectionData(heroCollection, { idField: 'id' }) as Observable<HeroInterface[]>;
  }


  getHero (id: string): Observable<HeroInterface | undefined> {
    return this.getHeroes().pipe(
    map(heroes => heroes.find(hero => hero.id === id))
);
}

  updateHero( hero : any) {
    const heroDocument = doc(this.firestore, HeroService.url + "/" + hero.id);
    return updateDoc(heroDocument, hero)
  }
  deleteHero( hero : any) {
    const heroDocument = doc(this.firestore, HeroService.url + "/" + hero.id);
    return deleteDoc(heroDocument)

  }
  maxRef():number{
    let heroesList :HeroInterface[] = []
    this.getHeroes()
      .subscribe(heroes=>heroesList = heroes);
    return heroesList.length+1
  }
  async createHero( hero : any) {
    const newHeroDocument = await addDoc(collection(this.firestore, HeroService.url), {
      name: hero.name,
      attack: hero.attack,
      esquive: hero.esquive,
      degat:hero.degat,
      life:hero.life,
      ref: this.maxRef()+1,
      weaponId: hero.weaponId,
      image:hero.image
    });
    return newHeroDocument
  }
  constructor(private messageService: MessageService,private firestore: Firestore) { }

}
