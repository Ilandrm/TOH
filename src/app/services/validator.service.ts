import {AbstractControl, ValidationErrors, ValidatorFn} from "@angular/forms";


  export const weaponValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const attaqueControl = control.get("attaque");
    const esquiveControl = control.get("esquive");
    const degatsControl = control.get("degats");
    const lifeControl = control.get("life");

    if (attaqueControl && esquiveControl && degatsControl && lifeControl) {
      const attaque = +attaqueControl.value || 0
      const esquive = +esquiveControl.value || 0
      const degats = +degatsControl.value || 0
      const life = +lifeControl.value || 0

      const total = attaque + esquive + degats + life;
      console.log(total)
      if(total != 0){
        return { totalTooHigh: true }
      }
    }
    return null
  }

