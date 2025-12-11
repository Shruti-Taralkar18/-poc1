import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { UserService } from '../../services/user-service';
import { Alert } from "../../reusableComponent/alert/alert";
import { Tabs } from "../../reusableComponent/tabs/tabs";
import { Highlight } from "../../directives/highlight";

@Component({
  selector: 'app-customers',
  imports: [ReactiveFormsModule, AsyncPipe, Alert, Tabs, Highlight],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers {
  userForm: FormGroup = new FormGroup({
    userId: new FormControl(0),
    fullName: new FormControl('',[Validators.required]),
    mobileNo: new FormControl('',[Validators.required,Validators.minLength(10),Validators.maxLength(10)]),
    emailId: new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required,Validators.minLength(5)]),
  });
  isFormSubmitted:boolean=false;
  http = inject(HttpClient);
  userList$:Observable<any[]>;
  userSrv=inject(UserService);
  selectedViewName:string='List View';
  constructor(){
    
    const result=this.userSrv.getAdditionTwoNo(12,6);
    const vsersion=this.userSrv.myAppVersion;
    this.userList$=this.http.get<any[]>('https://api.freeprojectapi.com/api/GoalTracker/getAllUsers');
  }
  onSaveUser() {
    this.isFormSubmitted=true;
    if(this.userForm.valid){
      const formValue = this.userForm.value;
    this.http.post('https://api.freeprojectapi.com/api/GoalTracker/register', formValue).subscribe({
      next: (response: any) => {
        alert('User saved successfully');
        this.userForm.reset();
        this.isFormSubmitted=false;
      },
      error: (error: any) => {
        alert('Error while saving user');
      },
    });
    }
  }
  onEditUser() {
    const formValue = this.userForm.value;
    this.http.put('https://api.freeprojectapi.com/api/GoalTracker/register', formValue).subscribe({
      next: (response: any) => {
        alert('User saved successfully');
      },
      error: (error: any) => {
        alert('Error while saving the User');
      },
    });
  }
 onEdit(data: any) {
  this.userForm.patchValue({
    userId: data.userId,
    fullName: data.fullName,
    mobileNo: data.mobileNo,
    emailId: data.emailId,
    password: data.password
  });
}

onSelectTab(tab:string){
this.selectedViewName=tab;
}
}
