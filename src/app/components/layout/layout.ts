import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonService } from '../../services/common-service';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet, FormsModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

  router = inject(Router);
  SelectedRole:string = '';
  BehaviorSubRole: string = '';
  constructor(private commonService: CommonService){

  }
  onLogOut(){
    localStorage.removeItem("mgmtAppUser");
    this.router.navigateByUrl('login');
  }
  onRoleChange(data:string){
    this.SelectedRole = data;
    this.commonService.objSubRole$.next(data);
    this.commonService.objBehaviorSubRole$.next(data);
  }
}
