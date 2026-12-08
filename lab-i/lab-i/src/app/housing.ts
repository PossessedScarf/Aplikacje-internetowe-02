import { Injectable } from '@angular/core';
import {HousingLocationInfo} from './housinglocation';

@Injectable({
  providedIn: 'root',
})
export class Housing {
  url = 'http://localhost:46612/locations';
  async getAllHousingLocations(): Promise<HousingLocationInfo[]> {
    const data = await fetch(this.url);
    return (await data.json()) ?? [];
  }

  async getHousingLocationById(id: string):
    Promise<HousingLocationInfo | undefined> {

    const response = await fetch(`${this.url}/${id}`);

    if (!response.ok) {
      console.error('Request failed:', response.status);
      return undefined;
    }

    return await response.json();
  }

}
