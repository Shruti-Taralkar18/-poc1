// import { NgIf } from '@angular/common';
// import { Component } from '@angular/core';
// import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

// @Component({
//   selector: 'app-reactive-form1',
//   imports: [ReactiveFormsModule,NgIf],
//   templateUrl: './reactive-form1.html',
//   styleUrl: './reactive-form1.css'
// })
// export class ReactiveForm1 {
// profileForm=new FormGroup({
//   name:new FormControl('',[Validators.required]),
//   username:new FormControl('',[Validators.required,Validators.minLength(5)]),
//   password:new FormControl('',[Validators.required,Validators.maxLength(50)])
// })
// onSubmit(){
//   console.log(this.profileForm.value)
// }
// get name(){
//   return this.profileForm.get('name');
// }
// get email(){
//   return this.profileForm.get('email');
// }
// get password(){
//   return this.profileForm.get('password');
// }
// // setValue(){
// //   this.profileForm.setValue({
// //     name:'test',
// //     email:'test@gmail.com',
// //     password:'123'
// //   })
// // }
// }


import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {  FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form1',
  standalone: true,
  imports: [ReactiveFormsModule,NgIf],
  templateUrl: './reactive-form1.html',
  styleUrl: './reactive-form1.css'
})
export class ReactiveForm1 {
  form = new FormGroup({
    username: new FormControl('', {
      validators: [Validators.required,Validators.minLength(5)]
    }),
    password: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/),
      ]
    }),
    terms: new FormControl(false)
  });

  // get usernameIsInvalid() {
  //   const control = this.form.get('username');
  //   return control?.invalid && (control?.touched || control?.dirty);
  // }

  get passwordIsInvalid() {
    return (
      this.form.controls.password.touched &&
      this.form.controls.password.invalid
    );
  }

  onSubmit() {
    // if (this.form.invalid) {
    //   this.form.markAllAsTouched();
    //   return;
      
    // }
    console.log(this.form.value);
    const enteredusername = this.form.value.username;
    const enteredpassword = this.form.value.password;
    console.log(enteredusername,enteredpassword)
    this.form.reset();
  }
  
}
