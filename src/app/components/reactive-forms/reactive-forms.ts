import { CommonModule, NgClass } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule,CommonModule,NgClass],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css'
})
export class ReactiveForms {

  constructor(private cdr: ChangeDetectorRef){
    this.GetAllComplaint();
  }

  httpclient = inject(HttpClient);
  corsProxy : string = 'https://cors-anywhere.herokuapp.com/';
  ComplaintApiUrl : string = 'https://projectapi.gerasim.in';
  isActiveSidePannel:boolean = false;
  ComplaintUsers:any[] = [];
  arrComplaint:any = {
      "userId": 0,
      "userName": "",
      "emailId": "",
      "fullName": "",
      "role": "",
      "createdDate": new Date(),
      "password": "",
      "projectName": "",
      "refreshToken": "",
      "refreshTokenExpiryTime": new Date()
    }

    userForm : FormGroup = new FormGroup({
      userId : new FormControl(0),
      userName : new FormControl("",[Validators.minLength(4)]),
      emailId : new FormControl(''),
      fullName : new FormControl(''),
      role : new FormControl(''),
      createdDate : new FormControl(new Date()),
      password : new FormControl(''),
      projectName : new FormControl(''),
      refreshToken : new FormControl(''),
      refreshTokenExpiryTime: new FormControl(new Date())
    })

   GetAllComplaint()
    {
     this.httpclient.get(this.corsProxy + this.ComplaintApiUrl +"/api/Complaint/GetAllUsers")
    .subscribe(
      (result:any)=>{   
        console.log(result);   
      this.ComplaintUsers = result.data;
      this.cdr.detectChanges(); 
    }, 
    error => alert('GetAllComplaint: '+ error.message))
  }

  OpenSidePannel(){
    this.isActiveSidePannel = !this.isActiveSidePannel;
  }
  CreateNewComplaintUser(){
    const formValue = this.userForm.value;
    this.httpclient.post(this.corsProxy + this.ComplaintApiUrl +"/api/Complaint/AddNewUser", formValue)
    .subscribe(
      (result:any)=>{    
        console.log(result);
        alert(result.message);
        this.GetAllComplaint();
        this.cdr.detectChanges(); 
    }, 
    error => alert('CreateNewComplaintUser '+ error.message))
  }
  UpdateComplaintUser(){

  }
  EditComplaintUsers(user:any){

  }
  DeleteComplaintUsers(userId:number){

  }
}
