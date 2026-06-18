import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { environment } from "../../../environments/environment";
@Injectable({
    providedIn: "root"
})
export class RegisterService implements OnInit {
    constructor(private http: HttpClient) {

    }

    registerRestaurant(restaurantData: object) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });
        return this.http.post(environment.API_URL + "restaurant/register", restaurantData, { headers });
    }


    ngOnInit() {

    }
}