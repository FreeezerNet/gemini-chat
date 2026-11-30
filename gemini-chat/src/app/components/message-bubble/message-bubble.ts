import { DatePipe } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';
import { Message } from '../../models';
import { MarkdownView } from '../markdown-view/markdown-view';

@Component({
  selector: 'app-message-bubble',
  imports: [DatePipe, MarkdownView],
  templateUrl: './message-bubble.html',
  styleUrl: './message-bubble.css',
})
export class MessageBubble {
  readonly message = input.required<Message>();
  readonly canEdit = input(false);
  readonly edit = output<string>();

  protected readonly editing = signal(false);
  protected readonly draft = signal('');

  startEdit(): void {
    this.draft.set(this.message().text);
    this.editing.set(true);
  }

  cancel(): void {
    this.editing.set(false);
  }

  save(): void {
    const text = this.draft().trim();
    if (!text) return;
    this.editing.set(false);
    this.edit.emit(text);
  }

  onDraftInput(event: Event): void {
    this.draft.set((event.target as HTMLTextAreaElement).value);
  }
}