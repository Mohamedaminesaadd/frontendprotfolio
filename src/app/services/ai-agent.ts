
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  ChatRequest,
  ChatResponse
} from '../models/chat.model';

@Injectable({
  providedIn: 'root'
})
export class AIAgentService {

  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  /**
   * Portfolio LLM API: POST http://45.81.6.148:8000/api/chat
   *   body     { message, thread_id }
   *   response { answer, thread_id }   (answer is Markdown)
   *
   * Called through the same-origin path, never the raw IP: the site is
   * served over HTTPS, so a browser would block a direct http:// call
   * (mixed content). The path is forwarded to the API by
   *   - vercel.json rewrites   in production
   *   - proxy.conf.json        under `ng serve`
   */
  private readonly apiUrl = '/api/chat';

  private getOrCreateThreadId(): string {

    if (!isPlatformBrowser(this.platformId)) {
      return 'ssr-session';
    }

    let threadId = localStorage.getItem('thread_id');

    if (!threadId) {
      threadId = crypto.randomUUID();
      localStorage.setItem('thread_id', threadId);
    }

    return threadId;
  }

  sendMessage(
    message: string,
    threadId?: string
  ): Observable<ChatResponse> {

    const request: ChatRequest = {
      message,
      thread_id: threadId || this.getOrCreateThreadId()
    };

    return this.http.post<ChatResponse>(
      this.apiUrl,
      request
    );
  }
}

