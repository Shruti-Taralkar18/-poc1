import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IEmployee, EmployeeModel } from '../../model/Employee.model';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']   
})
export class EmployeeComponent implements OnInit {
  http = inject(HttpClient);
  
  employeeList: IEmployee[] = [];
  employeeobj: EmployeeModel = new EmployeeModel(); 
  departmentList: any []=[];
  designationList:any []=[];

  ngOnInit(): void {
    this.loadEmployee();
   this.getDept();
  }

  loadEmployee() {
    this.http.get<IEmployee[]>("https://api.freeprojectapi.com/api/EmployeeApp/GetEmployees")
      .subscribe((res) => {
        this.employeeList = res;
      });
  }
  onSave(){
    this.http.post<EmployeeModel>("https://api.freeprojectapi.com/api/EmployeeApp/CreateEmployee",this.employeeobj).subscribe((res:EmployeeModel)=>{
    this.loadEmployee();
    })
  }
  getDept(){
this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments").subscribe((res:any)=>{
this.departmentList=res;
})
}
getDesignationByDept(){
  this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetDesignationsByDeptId?deptId="+this.employeeobj.departmentId).subscribe((res:any)=>{
    this.designationList=res;
  })
}
}
