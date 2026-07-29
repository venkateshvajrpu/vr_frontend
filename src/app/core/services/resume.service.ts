import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ResumeSession, GeneratedSections, AtsScore, Template } from '../models/resume.model';

const API = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class ResumeService {
  constructor(private http: HttpClient) {}

  uploadResume(file: File): Observable<ResumeSession> {
    const form = new FormData();
    form.append('resume', file);
    return this.http.post<ResumeSession>(`${API}/resume/upload`, form);
  }

  generateResume(sessionId: string, jobDescription: string, templateId: string): Observable<{
    session_id: string;
    generated_sections: GeneratedSections;
    ats_score: AtsScore | null;
  }> {
    return this.http.post<any>(`${API}/resume/generate`, {
      session_id: sessionId,
      job_description: jobDescription,
      template_id: templateId,
    });
  }

  getResume(sessionId: string): Observable<any> {
    return this.http.get<any>(`${API}/resume/${sessionId}`);
  }

  getTemplates(): Observable<Template[]> {
    return this.http.get<Template[]>(`${API}/resume/templates`);
  }

  getPreviewUrl(sessionId: string, templateId: string): string {
    return `${API}/export/${sessionId}/preview?template=${templateId}`;
  }
}
