import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InterviewMessage } from '../models/resume.model';

const API = 'http://localhost:3000/api';

export interface InterviewStartResponse {
  session_id: string;
  message: string;
  stage: number;
}

export interface InterviewMessageResponse {
  session_id: string;
  message: string;
  stage: number;
  completed: boolean;
  extracted_data?: any;
}

@Injectable({ providedIn: 'root' })
export class InterviewService {
  constructor(private http: HttpClient) {}

  startInterview(): Observable<InterviewStartResponse> {
    return this.http.post<InterviewStartResponse>(`${API}/interview/start`, {});
  }

  sendMessage(sessionId: string, message: string): Observable<InterviewMessageResponse> {
    return this.http.post<InterviewMessageResponse>(`${API}/interview/message`, {
      session_id: sessionId,
      message,
    });
  }
}
