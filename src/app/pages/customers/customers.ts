import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-customers',
  imports: [ReactiveFormsModule,AsyncPipe],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers {
  userForm: FormGroup = new FormGroup({
    userId: new FormControl(0),
    fullName: new FormControl(''),
    mobileNo: new FormControl(''),
    emailId: new FormControl(''),
    password: new FormControl(''),
  });
  http = inject(HttpClient);
  userList$:Observable<any[]>;

  constructor(){
    this.userList$=this.http.get<any[]>('https://api.freeprojectapi.com/api/GoalTracker/getAllUsers');
  }
  onSaveUser() {
    const formValue = this.userForm.value;
    this.http.post('https://api.freeprojectapi.com/api/GoalTracker/register', formValue).subscribe({
      next: (response: any) => {
        alert('User saved successfully');
      },
      error: (error: any) => {
        alert('Error while saving user');
      },
    });
  }
  onEdit(data:any){
    this.userForm = new FormGroup({
    userId: new FormControl(data.userId),
    fullName: new FormControl(data.fullName),
    mobileNo: new FormControl(data.mobileNo),
    emailId: new FormControl(data.emailId),
    password: new FormControl(data.password),
  });
  }
}
