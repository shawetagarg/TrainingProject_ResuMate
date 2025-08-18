import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ResumeService } from '../services/resume';

function noNumbersValidator(element: AbstractControl) {
  const value=element.value;
  if (!value) {
    return null;
  }
  const hasNumber = /\d/.test(element.value);
  return hasNumber ? { noNumbers: true } : null;
}

export function onlyNumbersValidator(control: AbstractControl) {
  const value = control.value;
  if (!value) {
    return null;
  }
  const onlyNumbers = /^\d+$/.test(value);
  return onlyNumbers ? null : { onlyNumbers: true };
}
export function dateOfBirthValidator(control: AbstractControl) {
   const value = control.value;
   if (!value) {
    return null;
  }
  const dob = new Date(control.value);
  const today = new Date();

  if (isNaN(dob.getTime())) {
    return { invalidDate: true };
  }
  
  if (dob > today) {
    return { futureDate: true };
  }

  const age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  const dayDiff = today.getDate() - dob.getDate();

  const is18 =
    age > 18 ||
    (age === 18 && (monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0)));

  return is18 ? null : { underage: true };
}

@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule, CommonModule,RouterModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  savedResumeId!: number;
  loginForm: any;
   isFormSubmitted = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private resumeService:ResumeService) {    
    console.log('User component loaded');
    this.createForm();   
    
  }

  logout() {
    // Clear session storage
    sessionStorage.clear();

    // Optionally show alert or toast
    alert('Logged out successfully');

    // Navigate to login or landing page
    this.router.navigate(['/']); // Change route if needed
  }

  

  createForm() {
    this.loginForm = this.fb.group({
      name: ['',[Validators.required,noNumbersValidator]],
      email: ['',[Validators.required,Validators.email]],
      phone: ['',[Validators.required,onlyNumbersValidator]],
      address: ['',[Validators.required]],
      dob: ['', [Validators.required, dateOfBirthValidator]],
     // photo: ['',[]],
      achievementSummary: ['',[Validators.required]],
      experience: ['',[Validators.required]],
      skills: ['',[Validators.required]],
      awards: ['',[Validators.required]],
      message: ['',[Validators.required]],
      certifications: ['',[Validators.required]],
      achievements: ['',[Validators.required]]
    });
  }
 submitForm() {
  this.isFormSubmitted = true;
  this.loginForm.markAllAsTouched();

  if (this.loginForm.invalid) {
     console.log('Form is invalid');
    return;
  }

  const formData = this.loginForm.value;

  this.resumeService.saveResume(formData).subscribe({
    next: (response) => {
      alert('Resume saved successfully!');
      this.openResumePreview();
      // this.router.navigate(['/home']); // Or redirect to another page
    },
    error: (error) => {
      console.error('Error saving resume:', error);
      alert('Error saving resume.');
    }
  });
}


openResumePreview() {
  this.resumeService.getLatestResume().subscribe({
    next: (response: any) => {
      const resume = response.data;

      // Open the preview page once
      const newWindow = window.open('/assets/resume-preview.html', '_blank');

      if (newWindow) {
        newWindow.onload = () => {
          newWindow.document.getElementById('name')!.textContent = resume.name;
          newWindow.document.getElementById('email')!.textContent = resume.email;
          newWindow.document.getElementById('phone')!.textContent = resume.phone;
          newWindow.document.getElementById('address')!.textContent = resume.address;
          newWindow.document.getElementById('dob')!.textContent = new Date(resume.dob).toDateString();

          // Match IDs in HTML
          newWindow.document.getElementById('summary')!.textContent = resume.achievementSummary;
          newWindow.document.getElementById('experience')!.textContent = resume.experience;
          newWindow.document.getElementById('skills')!.textContent = resume.skills;
          newWindow.document.getElementById('awards')!.textContent = resume.awards;
          newWindow.document.getElementById('project')!.textContent = resume.message;
          newWindow.document.getElementById('certifications')!.textContent = resume.certifications;
          newWindow.document.getElementById('achievements')!.textContent = resume.achievements;
        };
      }
    },
    error: (err) => {
      console.error('Error fetching latest resume:', err);
      alert('Could not open resume preview.');
    }
  });
}


  
   get f() {
    return this.loginForm.controls;
  }
  

  
}
