import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-photos',
  imports: [FormsModule,JsonPipe],
  templateUrl: './photos.html',
  styleUrl: './photos.css',
})
export class Photos implements OnInit {
  photoList: any[] = [];
  http = inject(HttpClient);
  isFormSubmitted: boolean = false;
  newPhoto: any = {
    albumId: 0,
    id: 0,
    title: '',
    url: '',
    thumbnailUrl: '',
  };

  ngOnInit(): void {
    this.getAllPhotos();
  }
  getAllPhotos() {
    this.http
      .get('https://jsonplaceholder.typicode.com/photos?_limit=10')
      .subscribe((result: any) => {
        this.photoList = result;
      });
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
