import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { AuthServiceService } from '../shared/services/auth-service.service';

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.css']
})
export class VerifyEmailComponent implements OnInit {
  loading= true;
  success= false;
  message= '';

  constructor(
    private  route:ActivatedRoute,
    private authService: AuthServiceService  ){}

  ngOnInit(): void {
    const token= this.route.snapshot.queryParamMap.get('token');

    if(!token){
      this.loading=false;
      this.success=false;
      this.message= 'Invalid verification link';
    }
    else{
    this.authService.verifyEmail(token).subscribe({
      next:(response :any)=>{
        this.loading =false;
        this.success=true;
        this.message=response.message ||'email verified successfully! you can login now(ui)'
      },
      error:(err)=>{
        this.loading=false;
      this.success=false;
      this.message= err.error?.error || 'verification failed(ui)';
      }
    })
  }
  }

}
