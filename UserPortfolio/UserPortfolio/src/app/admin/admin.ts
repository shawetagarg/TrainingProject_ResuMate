import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { ResumeService } from '../services/resume';

@Component({
  selector: 'app-admin',
  imports: [CommonModule,RouterModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit{
  activeTab: string='resumes' ;
  users: any[] = [];
  userData: any[] = [];
  constructor(private router: Router,private resumeService:ResumeService) {}

  setActiveTab(tabName: string) {
    this.activeTab = tabName;
  }

  ngOnInit(): void {
    const userType = sessionStorage.getItem('usertype');
  if (userType !== 'admin') {
    this.router.navigate(['/']); // redirect to home or login
    return; // stop execution
  }

      this.resumeService.getResumesForAdmin().subscribe({
      next: (response) => {
        console.log(this.activeTab);
        // Adjust depending on your backend's JSON structure
        this.users = response.data; 
      },
      error: (error) => {
        console.error('Error fetching resumes:', error);
        alert('Error fetching resumes.');
      }
    });

    this.resumeService.getUsers().subscribe({
      next: (response) => {
        console.log(this.activeTab);
        // Adjust depending on your backend's JSON structure
        this.userData = response.data; 
      },
      error: (error) => {
        console.error('Error fetching users:', error);
        alert('Error fetching users.');
      }
    });

  }
  
  openResume(id: number) {
  this.resumeService.getResumeById(id).subscribe({
    next: (response: any) => {
      const resume = response.data;
      const newWindow = window.open('/assets/resume-preview.html', '_blank');

      if (newWindow) {
        newWindow.onload = () => {
          newWindow.document.getElementById('name')!.textContent = resume.name;
          newWindow.document.getElementById('email')!.textContent = resume.email;
          newWindow.document.getElementById('phone')!.textContent = resume.phone;
          newWindow.document.getElementById('address')!.textContent = resume.address;
          newWindow.document.getElementById('dob')!.textContent = new Date(resume.dob).toDateString();
          newWindow.document.getElementById('summary')!.textContent = resume.achievement_summary;
          newWindow.document.getElementById('experience')!.textContent = resume.experience;
          newWindow.document.getElementById('skills')!.textContent = resume.skills;
          newWindow.document.getElementById('awards')!.textContent = resume.awards;
          newWindow.document.getElementById('project')!.textContent = resume.project;
          newWindow.document.getElementById('certifications')!.textContent = resume.certifications;
          newWindow.document.getElementById('achievements')!.textContent = resume.achievements;
        };
      }
    },
    error: (err) => {
      console.error('Error fetching resume by ID:', err);
      alert('Could not open resume preview.');
    }
  });
}
makeAdmin(userId: number) {
    if (!confirm('Are you sure you want to promote this user to admin?')) return;

    this.resumeService.makeAdmin(userId).subscribe({
      next: (res:any) => {
        alert('User promoted to admin successfully');
        // Refresh user list
        this.ngOnInit();
      },
      error: (err:any) => {
        console.error('Error making user admin:', err);
        alert('Could not promote user to admin.');
      }
    });
  }

  // ----------------------------
  // DELETE USER
  // ----------------------------
  deleteUser(userId: number) {
    if (!confirm('Are you sure you want to delete this user?')) return;

    this.resumeService.deleteUser(userId).subscribe({
      next: (res:any) => {
        alert('User deleted successfully');
        // Refresh user list
        this.ngOnInit();
      },
      error: (err:any) => {
        console.error('Error deleting user:', err);
        alert('Could not delete user.');
      }
    });
  }
  logout() {
    // Clear session storage
    sessionStorage.clear();

    // Optionally show alert or toast
    alert('Logged out successfully');

    // Navigate to login or landing page
    this.router.navigate(['/']); // Change route if needed
  }
}
