import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';
import { formatCurrency } from '@angular/common';

@Injectable({
  providedIn: 'root'
})

export class TripData {
  
  constructor(private http: HttpClient) {}
  url = 'http://localhost:3000/api/trips';

  getTrips() : Observable<Trip[]> {
    return this.http.get<Trip[]>(this.url);
  }

  addTrip(fromFata: Trip) : Observable<Trip> {
    return this.http.post<Trip>(this.url, FormData);
  }

  getTrip(tripCode: string) : Observable<Trip[]> {
    // console.log('Inside TripData::addTrips');
    return this.http.get<Trip[]>(this.url + '/' + tripCode);
  }

  updateTrip(FormData: Trip) : Observable<Trip[]> {
    // console.log('Inside TripData::addTrips');
    return this.http.put<Trip[]>(this.url + '/' + FormData.code, FormData);
  }
}
