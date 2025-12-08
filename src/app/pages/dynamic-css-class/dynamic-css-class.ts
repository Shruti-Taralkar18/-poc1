import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dynamic-css-class',
  imports: [FormsModule,NgClass,NgStyle],
  templateUrl: './dynamic-css-class.html',
  styleUrl: './dynamic-css-class.css'
})
export class DynamicCssClass {
divClassName:string='';
studentList=[
  {name: 'Abc',city:'Mumbai',status:true},
  {name:'Bcd',city:'Pune',status:false},
  {name:'Cde',city:'Mumbai',status:true},
  {name:'Def',city:'Nagpur',status:false}
];
themeColor:string="bg-info";
textColor="red";
myCss:any={
  'background-color':'yellow',
  'font-size':'20px',
  'color':'blue'
}
}
