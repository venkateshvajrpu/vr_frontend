import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ResumeService } from '../../core/services/resume.service';
import { Template, AtsScore } from '../../core/models/resume.model';

@Component({
  selector: 'app-preview',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="preview-container">
      <div class="sidebar">
        <h3>Settings</h3>

        <div class="setting-group">
          <label>Template</label>
          <div class="template-options">
            @for (t of templates; track t.id) {
              <div
                class="template-chip"
                [class.active]="selectedTemplate === t.id"
                (click)="selectTemplate(t.id)">
                {{ t.name }}
              </div>
            }
          </div>
        </div>

        <div class="setting-group">
          <label>Job Description</label>
          <textarea
            [(ngModel)]="jobDescription"
            placeholder="Paste job description..."
            rows="5">
          </textarea>
        </div>

        <button class="btn-generate" [disabled]="loading" (click)="generate()">
          {{ loading ? 'Generating...' : (generated ? 'Regenerate' : 'Generate Resume') }}
        </button>

        @if (atsScore) {
          <div class="ats-score">
            <div class="score-value" [class]="scoreClass">{{ atsScore.score }}<span>/100</span></div>
            <div class="score-label">ATS Match Score</div>
            <div class="score-feedback">{{ atsScore.feedback }}</div>
          </div>
        }

        @if (generated) {
          <button class="btn-export" (click)="goToExport()">Export Resume →</button>
        }
      </div>

      <div class="preview-pane">
        @if (generated) {
          <div class="preview-toolbar">
            <span class="preview-label">Live Preview</span>
          </div>
        }
        @if (!generated && !loading) {
          <div class="empty-state">
            Configure settings and click <strong>Generate Resume</strong> to see your preview.
          </div>
        }
        @if (loading) {
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Claude is crafting your resume...</p>
          </div>
        }
        @if (generated && safePreviewUrl) {
          <iframe
            [src]="safePreviewUrl"
            class="preview-iframe"
            title="Resume Preview">
          </iframe>
        }
      </div>
    </div>
  `,
  styleUrl: './preview.scss'
})
export class PreviewComponent implements OnInit {
  sessionId = '';
  templates: Template[] = [];
  selectedTemplate = 'modern';
  jobDescription = '';
  loading = false;
  generated = false;
  safePreviewUrl: SafeResourceUrl | null = null;
  atsScore: AtsScore | null = null;

  get scoreClass(): string {
    if (!this.atsScore) return '';
    if (this.atsScore.score >= 75) return 'score-high';
    if (this.atsScore.score >= 50) return 'score-mid';
    return 'score-low';
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private resumeService: ResumeService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    this.sessionId = this.route.snapshot.queryParams['session_id'] || sessionStorage.getItem('session_id') || '';
    this.jobDescription = sessionStorage.getItem('job_description') || '';

    this.resumeService.getTemplates().subscribe(t => this.templates = t);
  }

  selectTemplate(id: string) {
    this.selectedTemplate = id;
    if (this.generated) {
      this.refreshPreview();
    }
  }

  generate() {
    if (!this.sessionId) return;
    this.loading = true;

    this.resumeService.generateResume(this.sessionId, this.jobDescription, this.selectedTemplate).subscribe({
      next: (res) => {
        this.atsScore = res.ats_score;
        this.generated = true;
        this.loading = false;
        this.refreshPreview();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  refreshPreview() {
    const url = this.resumeService.getPreviewUrl(this.sessionId, this.selectedTemplate) + '&t=' + Date.now();
    this.safePreviewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  goToExport() {
    this.router.navigate(['/export'], { queryParams: { session_id: this.sessionId } });
  }
}
