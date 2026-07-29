import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  template: `
    <div class="home-container">
      <div class="hero">
        <h1>AI Resume Builder</h1>
        <p class="subtitle">Create a polished, ATS-optimized resume in minutes — powered by Claude AI.</p>
      </div>

      <div class="options">
        <div class="option-card" (click)="goTo('upload')">
          <div class="icon">📄</div>
          <h2>Upload Resume</h2>
          <p>Have an existing resume? Upload your PDF or DOCX and we'll enhance and tailor it for your target role.</p>
          <button class="btn btn-primary">Get Started</button>
        </div>

        <div class="divider-text">or</div>

        <div class="option-card" (click)="goTo('interview')">
          <div class="icon">🎙️</div>
          <h2>AI Interview</h2>
          <p>Starting from scratch? Our AI will interview you about your experience and build a resume for you.</p>
          <button class="btn btn-secondary">Start Interview</button>
        </div>
      </div>

      <div class="features">
        <div class="feature"><span>✅</span> ATS Score & Optimization</div>
        <div class="feature"><span>✅</span> 3 Professional Templates</div>
        <div class="feature"><span>✅</span> Export as PDF, DOCX, or JSON</div>
        <div class="feature"><span>✅</span> Job Description Targeting</div>
      </div>
    </div>
  `,
  styleUrl: './home.scss'
})
export class HomeComponent {
  constructor(private router: Router) {}

  goTo(path: string) {
    this.router.navigate([path]);
  }
}
