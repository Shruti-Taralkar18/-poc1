import { HttpClient } from '@angular/common/http';
import { Component,inject, OnInit, AfterViewInit,AfterViewChecked,OnDestroy, AfterContentInit, AfterContentChecked } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User implements OnInit, AfterViewChecked, AfterViewInit,AfterContentInit,AfterContentChecked, OnDestroy {
//  constructor(private http2: HttpClient){
//  } 
// old way of injecting httpclient service

http = inject(HttpClient)
userList:any []=[];
departmentArray:any []=[];
ngOnInit(): void {
    this.getUsers();
    this.getDept();
}
ngAfterViewInit(): void {
    console.log('ngafterviewinit')
}
ngAfterViewChecked(): void {
    console.log('ngafterviewchecked')
}
ngAfterContentInit(): void {
    console.log('ngaftercontentinit')
}
ngAfterContentChecked(): void {
    console.log('ngaftercontentchecked')
}
ngOnDestroy(): void {
    console.log('ngondestroy')
}
getUsers(){
this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((res:any)=>{
this.userList=res;
})
}
getDept(){
this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments").subscribe((res:any)=>{
this.departmentArray=res;
})
}
}
