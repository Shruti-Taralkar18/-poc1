import { Component,OnInit, OnDestroy,AfterContentChecked,AfterContentInit,AfterViewInit,AfterViewChecked,DoCheck } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding implements OnInit,OnDestroy,AfterContentChecked,AfterContentInit,AfterViewChecked,AfterViewInit,DoCheck {
courseName="Angular Full Course";
courseDuration:String="2.5hrs";
isActive:boolean=true;
myClassName:string="bg-primary";
selectedCityName:string='Mumbai';
myInputType="radio";
myInputType2="checkbox";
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
