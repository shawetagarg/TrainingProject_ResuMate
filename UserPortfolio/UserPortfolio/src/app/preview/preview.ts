import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router,ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { ResumeService } from '../services/resume';

@Component({
  selector: 'app-preview',
  imports: [],
  templateUrl: './preview.html',
  styleUrl: './preview.css'
})
export class Preview implements OnInit {
  resumeData: any;

  constructor(private route: ActivatedRoute, private resumeService: ResumeService) {}

 ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id')); // get id from URL

  this.resumeService.getResumeById(id).subscribe({
    next: (response: any) => {
      this.resumeData = response.data;
    },
    error: (err: any) => {
      console.error('Error fetching resume:', err);
      alert('Failed to load resume data.');
    }
  });
}


  downloadPDF(): void {
    const element = document.getElementById('resume');
    const opt = {
      margin: 0,
      filename: 'My_Resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, scrollY: 0 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };
    // @ts-ignore
    html2pdf().set(opt).from(element).save();
  }
}