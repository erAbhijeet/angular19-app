import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef , Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonService } from '../../services/common-service';

@Component({
  selector: 'app-template-forms',
  imports: [FormsModule,CommonModule ],
  templateUrl: './template-forms.html',
  styleUrl: './template-forms.css'
})

export class TemplateForms {
  httpclient = inject(HttpClient);
  corsProxy : string = 'https://cors-anywhere.herokuapp.com/';
  ComplaintApiUrl : string = 'https://projectapi.gerasim.in';

  arrState:string [] = ["MH","UP","MP","WB","Delhi","J&K","GJ"];
  arrCity:string [] = ["Mumbai","Bhopal","Varanasi","Delhi","Kolkata","Jammu","vadodara"];
  objRegistration: any = {    
    fName:'',    lName:'',    userName: '',    city:'',    state:'',    zip:'',    isTermChecked: ''  
  } 
  
  objAllPost:any[] = [];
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
  SelectedRole : string ='';
  BehaviorSubRole : string ='';
  constructor(private cdr: ChangeDetectorRef, private commonService: CommonService){ 
    this.GetAllComplaint();
     this.commonService.objSubRole$.subscribe((val:string)=>{
      this.SelectedRole = val;});
      this.commonService.objBehaviorSubRole$.subscribe((val:string)=>{
      this.BehaviorSubRole = val;});
  }
  
  GetAllPost()
    {
     this.httpclient.get("https://jsonplaceholder.typicode.com/posts")
    .subscribe(
      (result:any)=>{      
      this.objAllPost = result;
      this.cdr.detectChanges(); 
      console.log(this.objAllPost);
    }, 
    error => console.log(error))
  }

  SubmitRegistrationForm()
  {
    const formValue = this.objRegistration;    
  }
 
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

  CreateNewComplaintUser(){
    this.httpclient.post(this.corsProxy + this.ComplaintApiUrl +"/api/Complaint/AddNewUser", this.arrComplaint)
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
    this.httpclient.post(this.corsProxy + this.ComplaintApiUrl +"/api/Complaint/UpdateUser", this.arrComplaint)
    .subscribe(
      (result:any)=>{    
        console.log(result);
        alert(result.message);
        this.GetAllComplaint();
        this.cdr.detectChanges(); 
    }, 
    error => alert('UpdateComplaintUser '+ error.message))

  }
  EditComplaintUsers(user:any){
    this.arrComplaint = user;   
  }
  AddNewUser(){
    this.arrComplaint = {};
  }

  DeleteComplaintUsers(userId:number){
    if (confirm('Do you want to delete this user')){
       this.httpclient.delete(this.corsProxy + this.ComplaintApiUrl +"/api/Complaint/DeleteUserByUserId?="+userId)
       .subscribe(
       (result:any)=>{    
         console.log(result);
         alert(result.message);
         this.GetAllComplaint();
         this.cdr.detectChanges(); 
       }, 
       error => alert('DeleteComplaintUsers '+ error.message))
     }
  }
}
