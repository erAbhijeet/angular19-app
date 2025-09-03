import { CommonModule, NgClass } from '@angular/common';
import { Component,ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-angular-templates',
  imports: [FormsModule,CommonModule,NgClass],
  templateUrl: './angular-templates.html',
  styleUrl: './angular-templates.css'
})
export class AngularTemplates {

  //Examples of valiables 
  firstName:string = "Abhijeet";
  lastName: string = "Singh";
  City: string; //Only declaration
  Age: number;
  isActive: boolean | undefined;
  createdDate: Date = new Date();
  customDatatype: any;
  cityPlaceholder: string = "Please enter City";
  customDivClass: string = "col-6 bg-warning";
  num1:number =0;
  num2:number =0;
  SelectedCity:string="";
  arrState:string [] = ["MH","UP","MP","WB","PB","J&K","GJ"];

  classPrimary:string = "bg-warning";
  classSecondary:string = "";
  employeedivCSS: string = "";
  IsActiveClass: boolean = false;

  arrEmployeList: any[] = [
    {name:"abc", city:"Mumbai",salary:1234, isActive:true},
    {name:"qwerty", city:"Indore",salary:2234, isActive:false},
    {name:"asdf", city:"Pune",salary:3433, isActive:true},
    {name:"mno", city:"Mumbai",salary:9988, isActive:false},
    {name:"xyz", city:"Delhi",salary:8003, isActive:true}

  ]


  constructor(private cdr: ChangeDetectorRef){
    this.City = "Mumbai"; //Value assigned in constructor
    this.Age = 31;

    //Any type of datatype can be stored in variable
    this.customDatatype = "test"; //can assign string
    this.customDatatype = 1234567890 ;  //an assign number
    this.customDatatype = true;     //can assign boolean
    this.customDatatype = new Date(); // can assign date as well 
    
    
  }
//Method/function Overloading
  showMessage(stringParameter: string): void;
    showMessage(numberParameter: number, stringParameter: string): void;

    showMessage(stringOrNumberParameter: any, stringParameter?: string): void {
        if (stringOrNumberParameter && typeof stringOrNumberParameter == "number")
            alert("numberParameter = " + stringOrNumberParameter + ", stringParameter = " + stringParameter);
        else
            alert("stringParameter = " + stringOrNumberParameter);
    }

    
  showAlert():void
    showAlert(msg?:string,):void{
    if(msg != undefined)
      alert('Hello '+msg);
    else
      alert('Hello '+this.firstName);
    
  }
    onCityChange(){
      alert("your city has been changed");
    }

    ShowHideDiv(value:boolean){
      this.isActive = value;
    }

    employeeClass(cls:string){
      this.employeedivCSS = cls;
    }
}
