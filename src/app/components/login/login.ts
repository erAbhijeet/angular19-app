import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  router = inject(Router)
  
  loginForm : FormGroup = new FormGroup ({
    username : new FormControl('',[Validators.required, Validators.minLength(5)]),
    password : new FormControl('',[Validators.required, Validators.minLength(5)])
  })


  onLoginClick(){

    if (this.loginForm.valid) {
      const logindata = this.loginForm.value
      localStorage.setItem("mgmtAppUser", logindata.username);
      this.router.navigateByUrl('angulartemplates');
    }else{
      alert('Login details are incorrect!')
    }

  }

}
