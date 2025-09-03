import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { filter, forkJoin, from, interval, map, Observable, of, Subject, switchMap, take, timer } from 'rxjs';
import { CommonService } from '../../services/common-service';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-observables-and-rx-js',
  imports: [CommonModule, ReactiveFormsModule,FormsModule],
  templateUrl: './observables-and-rx-js.html',
  styleUrl: './observables-and-rx-js.css'
})
export class ObservablesAndRxJS {
    //GloblVariable
  data : any[] = [];
  //Observable
  myObservable$ = new Observable((observableObject)=>{
    setTimeout(() => { observableObject.next('First observable call 1 Sec')}, 1000);
    setTimeout(() => { observableObject.next('2nd observable call in 3 Sec.')}, 3000);
    setTimeout(() => { observableObject.next('3rd observable call in 5 Sec.')}, 5000);
  });

  //Observer or Observable Listner 
  GetObservable_AsyncData(){
    this.myObservable$.subscribe((val:any)=>{
      this.data.push(val);
      this.cdr.detectChanges(); 
    });
  }
  //of opratore - iterate all data 
  empList$ = of(["Raja","Abhi","Rupesh"]);

  //from oprator - iterate one by one data
  empListFrom$ = from(["Raja","Abhi","Rupesh"]);

  //Interval
  objinterval$ = interval(3000); //3 sec

  //Timer
  objTimer$ = timer(5000); //5 sec

  //Search User on typing
  txtUserSearch = new FormControl();
  objUsers :any;
  searchedUser: any;

  //switchMab variables
  SwitchMapSearch = new FormControl();
  SwitchMapData: any;


  
  //Behavior Subject & Service
   SelectedRole : string ='';
   BehaviorSubRole: string = '';
   ObjForkJoin : any;

  constructor(private cdr: ChangeDetectorRef, private commonService: CommonService ){
      this.commonService.objSubRole$.subscribe((val:string)=>{
        this.SelectedRole = val;
      });
      this.commonService.objBehaviorSubRole$.subscribe((val:string)=>{
        this.BehaviorSubRole = val;
      });

      //Subscribe of Oprerator
      this.empList$.subscribe(val=>{
        console.log("of Oprerator " + val);
      })

      //Subscribe from Oprerator
      this.empListFrom$.subscribe(val=>{
       // debugger;
        console.log("from Opretor " + val);
      })

      //Interval Execution; log data in every 3 sec.
      this.objinterval$.pipe(
        take(5)     //After this interval won't subscribe.
      ).subscribe(val =>{
        console.log("My interval timer: "+ val);
      })

      //Timer executes only once.
      this.objTimer$.subscribe(val =>{
        console.log("My timer: "+ val);
      }) 

      //Filter Operator using pipe.
      this.empListFrom$.pipe(
        //filter(val=> val.length > 5)
        filter(val=> val.includes('R'))
      ).subscribe(res =>{
        console.log("Filtered value: "+ res);
      })

      //Map Operator using pipe
      this.empList$.pipe(
        map(val=> val.filter(fval => fval.includes('R')))
      ).subscribe(res => {
         console.log("Map Filtered value: "+ res);
      })

      //Get filtered API responce from service using MAP operator
      this.commonService.getAllUsersList().subscribe((res:any)=>{
        console.log(res);
      })

      //Get filtered & Orignal API responce from service using MAP operator
      this.commonService.getAllUsers().subscribe((res:any)=>{
        console.log(res);
        this.objUsers = res;
      })

      //Get Search User Data
      this.txtUserSearch.valueChanges.pipe(
        filter(val=>val.length>=3)
      ).subscribe((res:any)=>{
        this.searchedUser = this.objUsers.filter((user:any)=> user.fullName.includes(res))
        console.log(this.searchedUser);
      })

      //forkJoin        
      forkJoin(this.empList$,this.empListFrom$).subscribe(res =>{
         this.ObjForkJoin = res
      })
      
      //switchmap
       this.SwitchMapSearch.valueChanges.pipe(
         switchMap((val:number)=> this.commonService.searchDepartmentByPid(val))        
       ).subscribe((res:any)=> 
       this.SwitchMapData = res.data[0]
       )

  }
  //get Department By Parent id
  Departmentid: number=0;
  objDepartment: any;
  onDepartmentClick(id:number){
    this.commonService.getDepartmentByPid(id).subscribe((res:any)=>{
        debugger;
        console.log(res);
        this.objDepartment = res.data;
      });
  }

}
