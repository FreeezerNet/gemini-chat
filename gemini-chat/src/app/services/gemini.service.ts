import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { GEMINI_API_KEY, GEMINI_MODEL } from '../gemini.config';
import { Message, Role } from '../models';

interface GeminiPart {
  text: string;
}

interface GeminiContent {
  role: Role;
  parts: GeminiPart[];
}

interface GeminiRequest {
  contents: GeminiContent[];
}

interface GeminiResponse {
  candidates?: { content?: GeminiContent }[];
}

@Injectable({ providedIn: 'root' })
export class GeminiService {
  private readonly http = inject(HttpClient);
  private readonly url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

  async generate(history: Message[]): Promise<string> {
    const body: GeminiRequest = {
      contents: history.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
    };

    const response = await firstValueFrom(
      this.http.post<GeminiResponse>(this.url, body, {
        headers: { 'x-goog-api-key': GEMINI_API_KEY },
      }),
    );

    const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error('Gemini returned an empty answer.');
    }
    return text;
  }
}