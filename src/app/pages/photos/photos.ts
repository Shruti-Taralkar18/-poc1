import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { Alert } from "../../reusableComponent/alert/alert";
import { Tabs } from "../../reusableComponent/tabs/tabs";
import { PhotoModel } from '../../model/Employee.model';

@Component({
  selector: 'app-photos',
  imports: [FormsModule, JsonPipe, Alert, Tabs],
  templateUrl: './photos.html',
  styleUrl: './photos.css',
})
export class Photos implements OnInit {
  photoList: PhotoModel[] = [];
  http = inject(HttpClient);
  isFormSubmitted: boolean = false;
  myTabList:string[]=['BasicInfo','Project','Task','Photos','Contact'];
  newPhoto: any = {
    albumId: 0,
    id: 0,
    title: '',
    url: '',
    thumbnailUrl: '',
  };
  constructor(private userSr:UserService){
    
   const sum=this.userSr.getAdditionTwoNo(14,18);
  }

  ngOnInit(): void {
    this.getAllPhotos();
  }

  // //api call done directly in the ts without service 
  // getAllPhotos() {
  //   this.http
  //     .get('https://jsonplaceholder.typicode.com/photos?_limit=10')
  //     .subscribe((result: any) => {
  //       this.photoList = result;
  //     });
  // }

  //api call done via service
  getAllPhotos(){
    this.userSr.getAllPhotos().subscribe({
      next:(res:any)=>{
        this.photoList=res;
      }
    })
  }
  onSavePhoto(myForm:NgForm) {
    this.isFormSubmitted=true;
    if(myForm.valid){
      this.http
      .post('https://jsonplaceholder.typicode.com/photos', this.newPhoto)
      .subscribe((response: any) => {
        alert('API call successful');
        this.getAllPhotos();
        myForm.reset();
        this.isFormSubmitted=false;
      });
    }
  }
  onUpdatePhoto() {
    this.http
      .put('https://jsonplaceholder.typicode.com/photos/' + this.newPhoto.id, this.newPhoto)
      .subscribe((response: any) => {
        alert('API call successful');
        this.getAllPhotos();
      });
  }
  onDelete(id: number) {
    const isDelete = confirm('Are you sure you want to delete');
    if (isDelete == true) {
      this.http
        .delete('https://jsonplaceholder.typicode.com/photos/' + id)
        .subscribe((response: any) => {
          alert('API call successful');
          this.getAllPhotos();
        });
    }
  }
  onEdit(data: any) {
    this.newPhoto = data;
  }
}
