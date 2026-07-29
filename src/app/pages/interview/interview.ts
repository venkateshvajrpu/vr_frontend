import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InterviewService } from '../../core/services/interview.service';
import { InterviewMessage } from '../../core/models/resume.model';

const STAGE_LABELS: Record<number, string> = {
  1: 'Contact Info',
  2: 'Career Summary',
  3: 'Work Experience',
  4: 'Education',
  5: 'Skills',
  6: 'Projects',
  7: 'Review',
};

@Component({
  selector: 'app-interview',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="interview-container">
      <div class="header">
        <h2>AI Interview</h2>
        @if (currentStage) {
          <div class="stage-badge">Stage {{ currentStage }}/7 — {{ stageLabel }}</div>
        }
      </div>

      <div class="chat-window" #chatWindow>
        @for (msg of messages; track $index) {
          <div [class]="'bubble ' + msg.role">
            <div class="bubble-content">{{ msg.content }}</div>
          </div>
        }
        @if (loading) {
          <div class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        }
      </div>

      @if (!completed) {
        <div class="input-row">
          <textarea
            [(ngModel)]="userInput"
            placeholder="Type your answer..."
            rows="2"
            (keydown.enter)="$event.preventDefault(); send()">
          </textarea>
          <button [disabled]="loading || !userInput.trim()" (click)="send()">Send</button>
        </div>
      }

      @if (completed) {
        <div class="completed-banner">
          <span>✅ Interview complete! Your resume data has been collected.</span>
          <button class="btn-next" (click)="goToPreview()">Continue to Preview →</button>
        </div>
      }
    </div>
  `,
  styleUrl: './interview.scss'
})
export class InterviewComponent implements OnInit {
  @ViewChild('chatWindow') chatWindow!: ElementRef;

  messages: InterviewMessage[] = [];
  userInput = '';
  loading = false;
  sessionId = '';
  currentStage = 0;
  completed = false;

  get stageLabel(): string {
    return STAGE_LABELS[this.currentStage] || '';
  }

  constructor(private interviewService: InterviewService, private router: Router) {}

  ngOnInit() {
    this.loading = true;
    this.interviewService.startInterview().subscribe({
      next: (res) => {
        this.sessionId = res.session_id;
        this.currentStage = res.stage;
        this.messages.push({ role: 'assistant', content: res.message });
        this.loading = false;
        this.scrollToBottom();
      },
      error: () => { this.loading = false; },
    });
  }

  send() {
    const text = this.userInput.trim();
    if (!text || this.loading) return;

    this.messages.push({ role: 'user', content: text });
    this.userInput = '';
    this.loading = true;
    this.scrollToBottom();

    this.interviewService.sendMessage(this.sessionId, text).subscribe({
      next: (res) => {
        this.currentStage = res.stage;
        this.messages.push({ role: 'assistant', content: res.message });
        this.completed = res.completed;
        if (res.completed) {
          sessionStorage.setItem('session_id', this.sessionId);
        }
        this.loading = false;
        this.scrollToBottom();
      },
      error: () => { this.loading = false; },
    });
  }

  goToPreview() {
    this.router.navigate(['/preview'], { queryParams: { session_id: this.sessionId } });
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.chatWindow) {
        this.chatWindow.nativeElement.scrollTop = this.chatWindow.nativeElement.scrollHeight;
      }
    }, 50);
  }
}
