import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './sign-up.html',
  styleUrls: ['./sign-up.css']
})
export class SignupComponent {
  signUpForm!: any;
  isFormSubmitted = false;

  constructor(private fb: FormBuilder, private authService: Auth, private router: Router) {
    this.createForm();
  }

  createForm() {
    this.signUpForm = this.fb.group({
      fullName: ['', Validators.required],
      userId: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  submitForm() {
      console.log('Form submitted');
    this.isFormSubmitted = true;
    this.signUpForm.markAllAsTouched();

    if (this.signUpForm.invalid) {
      console.log('Form is invalid');
      return;
    }

    const formData = this.signUpForm.value;
    this.authService.signup(formData).subscribe({
      next: (res) => {
        alert('Signup successful!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Signup error:', err);
        alert('Signup failed!');
      }
    });
  }

  get f() {
    return this.signUpForm.controls;
  }
}
