import { Component, ErrorHandler, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthServiceService } from '../shared/services/auth-service.service';
import { NotificationServiceService } from '../shared/services/notification-service.service';
import { Router } from '@angular/router';
import { ErrorHandlerServiceService } from '../shared/services/error-handler-service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit{
  hide=true;
  loginForm!: FormGroup;
  loading =false;
  showResendLink =false;
  userEmail='';

  constructor(
    private fb:FormBuilder,
    private authService: AuthServiceService,
    private router :Router,
    private notification:NotificationServiceService,
    private errorHandlingService :ErrorHandlerServiceService
  ){
    this.loginForm=this.fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required]],
      
    })
  }
  ngOnInit(): void {
    if(this.authService.isLoggedIn()){
      this.authService.redirectBasedOnRole();
    }
  }
  submit(){
    this.loading=true;
    const formData= this.loginForm.value;
    const authData={
      email :formData.email?.trim().toLowerCase(),
      password:formData.password
    };

    this.authService.login(authData).subscribe({
      next:(response:any)=>{
        this.loading =false;
        this.authService.redirectBasedOnRole();

      },
      error:(err)=>{  
        this.loading =false;
        const errorMsg= err.error?.error || 'Login Failed.(ui)'
        if(err.status ===403 && errorMsg.toLowerCase().includes('verify')){
          this.showResendLink =true;
          this.userEmail = this.loginForm.value.email;
        }
        else{
          this.showResendLink= false;

        }
        this.notification.error(errorMsg);
          console.error('Login error:',err);
        }
    });
  }

  resendVerification(){
    if(!this.userEmail){
      this.notification.error('Please enter your email address')
    }
    this.showResendLink= false;
    this.loading=true;
    this.authService.resendVerificationEmail(this.userEmail).subscribe({
      next:(response :any) =>{
        this.loading=false;
        this.notification.success(response.message || 'Verification email sent, please check your inbox')
      },
      error:(err)=>{
        this.loading=false;
        this.errorHandlingService.handle(err,'Failed to send verification email, please try again')
      }
    })
  }

  forgot(){
    this.router.navigate(['/forgot-password']);
  }
}
