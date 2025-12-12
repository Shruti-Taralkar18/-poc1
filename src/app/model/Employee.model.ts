export interface IEmployee {
  employeeId: number;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfJoining: string;
  employeeType: string;
  salary: number;
  departmentName: string;
  designationName: string;
}

export class EmployeeModel {
  employeeId: number;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfJoining: string;
  departmentId: number;
  designationId: number;
  employeeType: string;
  salary: number;

  constructor() {
    this.employeeId = 0;
    this.fullName = '';
    this.email = '';
    this.phone = '';
    this.gender = '';
    this.dateOfJoining = '';
    this.departmentId = 0;
    this.designationId = 0;
    this.employeeType = '';
    this.salary = 0;
  }
}
export interface PhotoModel{
  albumId:number;
  id:number;
  title:string;
  url:string;
  thumbnailUrl:string;
}
