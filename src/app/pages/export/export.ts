import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExportService } from '../../core/services/export.service';

interface ExportOption {
  format: string;
  label: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-export',
  standalone: true,
  imports: [],
  template: `
    <div class="export-container">
      <div class="card">
        <h2>Export Your Resume</h2>
        <p class="subtitle">Download your resume in your preferred format.</p>

        <div class="options">
          @for (opt of options; track opt.format) {
            <div
              class="option-card"
              [class.downloading]="downloading === opt.format"
              (click)="download(opt.format)">
              <div class="icon">{{ opt.icon }}</div>
              <div class="info">
                <div class="label">{{ opt.label }}</div>
                <div class="desc">{{ opt.description }}</div>
              </div>
              @if (downloading !== opt.format) {
                <div class="arrow">↓</div>
              }
              @if (downloading === opt.format) {
                <div class="spinner"></div>
              }
            </div>
          }
        </div>

        <div class="actions">
          <button class="btn-back" (click)="goBack()">← Edit Resume</button>
          <button class="btn-new" (click)="startNew()">Build Another Resume</button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './export.scss'
})
export class ExportComponent implements OnInit {
  sessionId = '';
  downloading: string | null = null;

  options: ExportOption[] = [
    { format: 'pdf', label: 'PDF', icon: '📄', description: 'Best for most applications — preserves layout perfectly.' },
    { format: 'docx', label: 'Word Document', icon: '📝', description: 'Editable DOCX file for further customization.' },
    { format: 'json', label: 'JSON Data', icon: '{ }', description: 'Structured resume data for integrations or ATS tools.' },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private exportService: ExportService,
  ) {}

  ngOnInit() {
    this.sessionId = this.route.snapshot.queryParams['session_id'] || sessionStorage.getItem('session_id') || '';
  }

  download(format: string) {
    this.downloading = format;

    if (format === 'pdf') {
      this.exportService.exportPdf(this.sessionId).subscribe({
        next: (blob) => {
          this.exportService.triggerDownload(blob, 'resume.pdf');
          this.downloading = null;
        },
        error: () => { this.downloading = null; },
      });
    } else if (format === 'docx') {
      this.exportService.exportDocx(this.sessionId).subscribe({
        next: (blob) => {
          this.exportService.triggerDownload(blob, 'resume.docx');
          this.downloading = null;
        },
        error: () => { this.downloading = null; },
      });
    } else {
      this.exportService.downloadJson(this.sessionId);
      this.downloading = null;
    }
  }

  goBack() {
    this.router.navigate(['/preview'], { queryParams: { session_id: this.sessionId } });
  }

  startNew() {
    sessionStorage.clear();
    this.router.navigate(['/']);
  }
}
