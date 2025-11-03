import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css'
})
export class ReactiveForm {
name=new FormControl('');
password=new FormControl('');
displayValue(){
  console.log(this.name.value,this.password.value);
}
setValues(){
  this.name.setValue('Shruti');
  this.password.setValue('abvc');
}
}
