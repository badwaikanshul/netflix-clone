import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthServiceService } from '../shared/services/auth-service.service';
import { NotificationServiceService } from '../shared/services/notification-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  forgotPasswordForm !:FormGroup;
loading=false;

constructor(
  private fb:FormBuilder,
  private authService: AuthServiceService,
  private notification:NotificationServiceService,
  private ruter: Router
){
this.forgotPasswordForm= this.fb.group({
  email:['',[Validators.required,Validators.email]]
});
}
submit(){
  this.loading =true;
  const email =this.forgotPasswordForm.value.email?.trim().toLowerCase();
  console.log("coming inside submit")
  this.authService.forgotPassword(email).subscribe({
    next :(response:any) =>{
      this.loading = false;
      this.notification.success(response.message);
      this.ruter.navigate(['/login'])
    },
    error:(err)=>{
      this.loading= false;
      this.notification.error(err.error?.error|| 'Failed to send reset email ')
    }
  })
}
}
