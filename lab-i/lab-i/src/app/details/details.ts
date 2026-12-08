import {Component, inject, ChangeDetectorRef} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Housing} from '../housing';
import {HousingLocationInfo} from '../housinglocation';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  route = inject(ActivatedRoute);
  housingService = inject(Housing);
  cdr = inject(ChangeDetectorRef);

  housingLocation: HousingLocationInfo | undefined;

  constructor() {
    const housingLocationId = this.route.snapshot.params['id'];

    this.housingService.getHousingLocationById(housingLocationId)
      .then((housingLocation) => {
        this.housingLocation = housingLocation;
        this.cdr.markForCheck();
      });
  }
}
