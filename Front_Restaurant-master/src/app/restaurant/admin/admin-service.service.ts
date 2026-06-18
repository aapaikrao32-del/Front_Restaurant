import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from "../../../environments/environment";
@Injectable({
  providedIn: 'root'
})
export class AdminServiceService {

  restaurantData = {};
  constructor(private http: HttpClient) {

  }

  listRestaurant() {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.get(environment.API_URL + "restaurant/getRestaurant", { headers });
  }

  onRestaurant(restName, rest_id) {
    return this.restaurantData = {
      restName: restName,
      rest_id: rest_id
    };
    
  }
}
