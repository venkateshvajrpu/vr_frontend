import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class ExportService {
  constructor(private http: HttpClient) {}

  downloadPdf(sessionId: string): void {
    window.open(`${API}/export/${sessionId}/pdf`, '_blank');
  }

  downloadDocx(sessionId: string): void {
    window.open(`${API}/export/${sessionId}/docx`, '_blank');
  }

  downloadJson(sessionId: string): void {
    window.open(`${API}/export/${sessionId}/json`, '_blank');
  }

  // For POST-based PDF/DOCX (sends request and triggers download)
  exportPdf(sessionId: string): Observable<Blob> {
    return this.http.post(`${API}/export/${sessionId}/pdf`, {}, { responseType: 'blob' });
  }

  exportDocx(sessionId: string): Observable<Blob> {
    return this.http.post(`${API}/export/${sessionId}/docx`, {}, { responseType: 'blob' });
  }

  triggerDownload(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
