import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [],
  template: `
    <div
      class="drop-zone"
      [class.dragover]="isDragOver"
      [class.has-file]="selectedFile"
      (dragover)="onDragOver($event)"
      (dragleave)="isDragOver = false"
      (drop)="onDrop($event)"
      (click)="fileInput.click()">

      <input #fileInput type="file" accept=".pdf,.docx,.doc" (change)="onFileChange($event)" hidden>

      @if (!selectedFile) {
        <div>
          <div class="upload-icon">📁</div>
          <div class="upload-text">Drag & drop your resume here</div>
          <div class="upload-sub">or click to browse (PDF, DOCX)</div>
        </div>
      }

      @if (selectedFile) {
        <div class="file-info">
          <div class="file-icon">📄</div>
          <div class="file-name">{{ selectedFile.name }}</div>
          <div class="file-size">{{ formatSize(selectedFile.size) }}</div>
          <button class="remove-btn" (click)="removeFile($event)">✕</button>
        </div>
      }
    </div>
  `,
  styleUrl: './file-upload.scss'
})
export class FileUploadComponent {
  @Output() fileSelected = new EventEmitter<File>();

  selectedFile: File | null = null;
  isDragOver = false;

  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.isDragOver = true;
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.isDragOver = false;
    const file = e.dataTransfer?.files[0];
    if (file) this.setFile(file);
  }

  onFileChange(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files?.[0]) this.setFile(input.files[0]);
  }

  setFile(file: File) {
    this.selectedFile = file;
    this.fileSelected.emit(file);
  }

  removeFile(e: Event) {
    e.stopPropagation();
    this.selectedFile = null;
  }

  formatSize(bytes: number): string {
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }
}
