import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-alert',
  imports: [NgClass],
  templateUrl: './alert.html',
  styleUrl: './alert.css'
})
export class Alert {
@Input() alertType:string='';
@Input() alertMessage:string='';
// @Input() className:string='';
// //rather than making a variable and binding it in each html file, we can directly use it in ngclass using condition as done in alert.html

//Another way to do is using giving condition in ngonit method
// className:string='';
// ngOnInit(){
//   if(this.alertType=='Success'){
//     this.className='alert-success';
//   }else if(this.alertType=='Error'){
//     this.className='alert-danger';
//   }else if(this.alertType=='Warning'){
//     this.className='alert-warning';
//   }
// }


}
