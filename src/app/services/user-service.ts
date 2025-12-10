import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  myAppVersion:string="V-1001";
  http=inject(HttpClient);
  getAdditionTwoNo(num1:number,num2:number){
    debugger;
     return num1+num2;
  }
  getAllPhotos(){
    return this.http.get("https://jsonplaceholder.typicode.com/photos?_limit=10")
  }
}
