import { NgIf, NgFor } from '@angular/common';
import { Component,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [NgIf,NgFor,FormsModule],//ngif is deprecated(outdated)
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css'
})
export class ControlFlow {
isText:boolean=true;
isTextVisible= signal<boolean>(true);
selectedCaste:string='';
isStudentActive=signal<boolean>(true);

// constructor(){
//   setTimeout(() =>{
//     this.isText=false;
//     this.isTextVisible.set(true)
//   },6000);
// }
cityList:string []=["Mumbai","Pune","Nagpur","Thane"];
studentList=[
  {name: 'Abc',city:'Mumbai',status:'true'},
  {name:'Bcd',city:'Pune',status:'false'},
  {name:'Cde',city:'Mumbai',status:'true'},
  {name:'Def',city:'Nagpur',status:'false'}
]
hideText(){
  this.isTextVisible.set(false);
}
showText(){
  this.isTextVisible.set(true);
}
changeStatus(value:boolean){
  this.isStudentActive.set(value)
}
}
