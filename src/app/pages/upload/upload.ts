import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ResumeService } from '../../core/services/resume.service';
import { FileUploadComponent } from '../../components/file-upload/file-upload';
import { ProgressStepsComponent } from '../../components/progress-steps/progress-steps';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [FormsModule, FileUploadComponent, ProgressStepsComponent],
  template: `
    <div class="upload-container">
      <app-progress-steps [currentStep]="1"></app-progress-steps>

      <div class="card">
        <h2>Upload Your Resume</h2>
        <p class="hint">Supported formats: PDF, DOCX (max 5MB)</p>

        <app-file-upload (fileSelected)="onFileSelected($event)"></app-file-upload>

        @if (!loading) {
          <div class="job-section">
            <label>Job Description <span class="optional">(optional — improves ATS score)</span></label>
            <textarea
              [(ngModel)]="jobDescription"
              placeholder="Paste the job description here to tailor your resume..."
              rows="6">
            </textarea>
          </div>
        }

        @if (error) {
          <div class="error">{{ error }}</div>
        }

        <button
          class="btn-upload"
          [disabled]="!selectedFile || loading"
          (click)="upload()">
          @if (!loading) { Parse & Continue → }
          @else { Analyzing resume with AI... }
        </button>
      </div>
    </div>
  `,
  styleUrl: './upload.scss'
})
export class UploadComponent {
  selectedFile: File | null = null;
  jobDescription = '';
  loading = false;
  error = '';

  constructor(private resumeService: ResumeService, private router: Router) {}

  onFileSelected(file: File) {
    this.selectedFile = file;
    this.error = '';
  }

  upload() {
    if (!this.selectedFile) return;
    this.loading = true;
    this.error = '';

    this.resumeService.uploadResume(this.selectedFile).subscribe({
      next: (session) => {
        sessionStorage.setItem('session_id', session.session_id);
        sessionStorage.setItem('job_description', this.jobDescription);
        this.router.navigate(['/preview'], { queryParams: { session_id: session.session_id } });
      },
      error: (err) => {
        this.error = err.error?.error || 'Failed to upload resume. Please try again.';
        this.loading = false;
      },
    });
  }
}
