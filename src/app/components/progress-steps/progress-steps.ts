import { Component, Input } from '@angular/core';

const STEPS = ['Choose', 'Input', 'Preview', 'Export'];

@Component({
  selector: 'app-progress-steps',
  standalone: true,
  imports: [],
  template: `
    <div class="steps">
      @for (step of steps; track step; let i = $index) {
        <div class="step-wrapper">
          <div class="step" [class.active]="i + 1 === currentStep" [class.done]="i + 1 < currentStep">
            <div class="circle">{{ i + 1 < currentStep ? '✓' : (i + 1) }}</div>
            <div class="label">{{ step }}</div>
          </div>
          @if (i < steps.length - 1) {
            <div class="connector" [class.done]="i + 1 < currentStep"></div>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './progress-steps.scss'
})
export class ProgressStepsComponent {
  @Input() currentStep = 1;
  steps = STEPS;
}
