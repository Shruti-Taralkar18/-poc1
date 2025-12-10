import { DatePipe, JsonPipe, LowerCasePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component,OnInit, OnDestroy,AfterContentChecked,AfterContentInit,AfterViewInit,AfterViewChecked,DoCheck } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NaPipe } from '../../pipes/na-pipe';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule,UpperCasePipe,LowerCasePipe,TitleCasePipe,SlicePipe,DatePipe,JsonPipe,NaPipe],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding implements OnInit,OnDestroy,AfterContentChecked,AfterContentInit,AfterViewChecked,AfterViewInit,DoCheck {
courseName="Angular Full Course";
course2="angular full course";
courseDuration:String="2.5hrs";
isActive:boolean=true;
myClassName:string="bg-primary";
selectedCityName:string='Mumbai';
myInputType="radio";
myInputType2="checkbox";

rollNoList:number []=[11,12,13,14,15,16,17,18,19,20];

currentDate:Date=new Date();

studentObj:any={
name:"John",
city:"Pune",
state:"Maharashtra",
contact:{
  mobileNo:"1234567890",
  email:"john@gmail.com"
}
}
studentObj2:any={
name:"John",
// city:"Pune",
state:"",
contact:{
  // mobileNo:"1234567890",
  mobileNo:null,
  email:"john@gmail.com"
}
}


showAlert(){
  alert("Welcome to Angular")
}
changeCourseName(name:string){
  this.courseName=name;
}
onCityChange(){
  alert("City Got Changed")
}
ngOnInit(): void {
    console.log('ngoninit')
}
ngDoCheck(): void {
    console.log('ngdocheck')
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
mouseEnterIn(){
  console.log('Mouse In');
}
}
