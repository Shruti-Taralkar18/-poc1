import { Component,effect,signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css'
})
export class Signal {
  courseName:string=("Angular"); //normal variable declared

  angularVersion=signal("21");  //signal declared
  cousreDuration=signal<string>('2 months');  //declared signal as string type
  cityList=signal<string[]>(["Mumbai","Pune"]);
  cityList1=signal<string[]>(["Mumbai","Pune"]);
  studentObj=signal<any>({
    name:"ABC",
    city:"Mumbai"
  })
  changedDuration(){
    this.courseName="Java";
    this.cousreDuration.set("3 months");
  } 
  addCity(cityName:string){
    this.cityList.update((old:string[])=>[...old,cityName]);
    //this update() will add new value to the existing array
  }
  addCity1(){
    this.cityList1.set(["Nagpur"]); 
    //this set() will replace the old array values to new
  }
  changeCity(){
    this.studentObj.update((oldObj:any)=>({...oldObj,city:'Pune'}))

    //using set()
    // this.studentObj.set({
    //   name:"ABC",
    //   city:"Pune"
    // })
  }
  count=signal(10);
  // updateValue(val:string){
  //    if(val=='inc'){
  //     this.count.set(this.count()+1)
  //    }
  //    else[
  //     this.count.set(this.count()-1)
  //    ]
  // }
  constructor(){
    effect(()=>{
      console.log(this.count());
    })
  }
}
