import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(private router: Router, private authService: Auth) {}
     
 login(form: NgForm) {
    if (form.valid) {
      const { email, password } = form.value;

      const loginData = {
        userId: email,    // match Node API expected field
        password: password
      };

      this.authService.login(loginData).subscribe({
        next: (res) => {
          console.log('Login success:', res);
  
          // store values in session
          sessionStorage.setItem('username', res.data.userId);
          sessionStorage.setItem('fullName', res.data.fullName);
          sessionStorage.setItem('usertype', res.data.isAdmin==1 ? 'admin' : 'user');
  
          alert(`Login successful! Welcome ${res.data.fullName}`);
  
          // Redirect based on role
          if (res.data.isAdmin) {
            this.router.navigate(['/home']);
          } else {
            this.router.navigate(['/home']);
          }
        },
        error: (err) => {
          console.error('Login error:', err);
          alert(err.error?.error || 'Invalid username or password');
        }
      });
  
    } else {
      alert('Form is invalid');
    }
     
  }

  navigateToSignup() {
  this.router.navigate(['/sign-up']);
}
}
