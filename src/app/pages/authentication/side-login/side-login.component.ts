import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { LoginService } from '@services/login.service';
import { BrandingComponent } from 'src/app/layouts/border/sidebar/branding.component';

@Component({
  selector: 'app-side-login',
  imports: [RouterModule, MaterialModule, FormsModule, ReactiveFormsModule, BrandingComponent],
  templateUrl: './side-login.component.html',
  styles: [`
    .branding-center {
        display: flex;
        align-items: center;      
        justify-content: center;  
      }
   `]
})

export class AppSideLoginComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, 
              private router: Router,
              private loginService : LoginService
            ){
        this.form = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required]
    });
  }

  getEmailError(): string {
    const control = this.form.controls['email'];

    if (!control || !control.errors) return '';
    if (control.errors['required']) {
      return 'Email is required';
    }
    if (control.errors['email']) {
      return 'Please enter a valid email address';
    }

    return '';
  }


getPasswordError(): string {
  const control = this.form.controls['password'];
  if (!control || !control.errors) return '';

  if (control.errors['required']) {
    return 'Password is required';
  }

  return '';
}

  


    onSubmit(){ 
      this.form.markAllAsTouched();
      if (this.form.invalid) {
        return;
      }

    const formData = new FormData();
    formData.append('email', this.form.controls['email'].value);
    formData.append('password', this.form.controls['password'].value);
    
     this.loginService.login(formData).subscribe({
      next: (res: any) => {
        this.form.reset(); 
        console.log("logged in successfully")
        
        localStorage.setItem('access_token', res.access_token);
        this.loginService.isLoggedIn.set(true); 
        this.router.navigateByUrl('/dashboard');
      },
      error: (err) => {
        console.error(err);
      }
    });
    
  }
  forgot(){ alert('Password reset link sent '); }
}



  


