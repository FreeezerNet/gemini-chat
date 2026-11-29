import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { ChatError, Message } from '../models';
import { ConversationService, createMessage } from './conversation.service';
import { GeminiService } from './gemini.service';

function toErrorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) return 'Network error: unable to reach Gemini.';
    if (err.status === 429) return 'Free quota reached (429). Wait a moment and try again.';
    if (err.status === 400 || err.status === 403) {
      return `Gemini rejected the request (${err.status}). Check your API key and model name.`;
    }
    return `Gemini error ${err.status}: ${err.statusText}`;
  }
  return err instanceof Error ? err.message : 'Unknown error.';
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly conversations = inject(ConversationService);
  private readonly gemini = inject(GeminiService);

  readonly loadingId = signal<string | null>(null);
  readonly error = signal<ChatError | null>(null);

  async send(conversationId: string, text: string): Promise<void> {
    const history = this.conversations.addMessage(conversationId, createMessage('user', text));
    await this.ask(conversationId, history);
  }

  async editAndResend(conversationId: string, messageId: string, text: string): Promise<void> {
    const history = this.conversations.replaceFrom(conversationId, messageId, createMessage('user', text));
    await this.ask(conversationId, history);
  }

  private async ask(conversationId: string, history: Message[]): Promise<void> {
    this.loadingId.set(conversationId);
    this.error.set(null);
    try {
      const answer = await this.gemini.generate(history);
      this.conversations.addMessage(conversationId, createMessage('model', answer));
    } catch (err: unknown) {
      this.error.set({ conversationId, message: toErrorMessage(err) });
    } finally {
      this.loadingId.set(null);
    }
  }
}