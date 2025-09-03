import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, shareReplay, Subject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  constructor(private http: HttpClient){

  }

  objSubRole$ : Subject<string> = new Subject<string>
  objBehaviorSubRole$ : BehaviorSubject<string> = new BehaviorSubject<string>("");

  corsProxy : string = 'https://cors-anywhere.herokuapp.com/';
  ComplaintApiUrl : string = 'https://projectapi.gerasim.in';

  private mapUserdata = new Map<number, Observable<any>>();

  // Use single operator MAP to get filtered data
  getAllUsersList(){
    return this.http.get(this.corsProxy + this.ComplaintApiUrl + '/api/Complaint/GetAllUsers')
    .pipe(
      map((val:any)=> val.data.map((x:any) => {
        return {id: x.userId, fullName: x.fullName}
      }))
    );
  }



  // Use two operators TAP & MAP to get filtered data
  getAllUsers(){
    return this.http.get(this.corsProxy + this.ComplaintApiUrl + '/api/Complaint/GetAllUsers')
    .pipe(
      tap(val=> {
        console.log(val)
      }),
      map((val:any)=> val.data.map((x:any) => {
        return {id: x.userId, fullName: x.fullName}
      }))
    );
  }

  //https://projectapi.gerasim.in/api/Complaint/GetChildDepartmentByParentId?deptId=12601
  getDepartmentByPid(id:number) : any | undefined{
    if(!this.mapUserdata.has(id)){
      const data = this.http.get(this.corsProxy + this.ComplaintApiUrl + '/api/Complaint/GetChildDepartmentByParentId?deptId='+ id).pipe(
        shareReplay(1)
      );
     this.mapUserdata.set(id, data)
    }
    return this.mapUserdata.get(id)
  }
   searchDepartmentByPid(id:number) : any | undefined{
      return this.http.get(this.corsProxy + this.ComplaintApiUrl + '/api/Complaint/GetChildDepartmentByParentId?deptId='+ id)
     
  }


}