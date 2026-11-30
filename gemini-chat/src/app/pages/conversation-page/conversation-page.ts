import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MessageBubble } from '../../components/message-bubble/message-bubble';
import { MessageForm } from '../../components/message-form/message-form';
import { SearchBox } from '../../components/search-box/search-box';
import { ChatService } from '../../services/chat.service';
import { ConversationService } from '../../services/conversation.service';

@Component({
  selector: 'app-conversation-page',
  imports: [RouterLink, SearchBox, MessageBubble, MessageForm],
  templateUrl: './conversation-page.html',
  styleUrl: './conversation-page.css',
})
export class ConversationPage {
  /** Filled by the router from the :id parameter (withComponentInputBinding). */
  readonly id = input.required<string>();

  private readonly conversationService = inject(ConversationService);
  private readonly chat = inject(ChatService);

  protected readonly conversation = computed(() => this.conversationService.getById(this.id()));
  protected readonly isLoading = computed(() => this.chat.loadingId() === this.id());
  protected readonly errorMessage = computed(() => {
    const error = this.chat.error();
    return error?.conversationId === this.id() ? error.message : null;
  });

  protected readonly searchTerm = signal('');
  protected readonly visibleMessages = computed(() => {
    const messages = this.conversation()?.messages ?? [];
    const keyword = this.searchTerm().trim().toLowerCase();
    return keyword ? messages.filter((m) => m.text.toLowerCase().includes(keyword)) : messages;
  });

  send(text: string): void {
    void this.chat.send(this.id(), text);
  }

  edit(messageId: string, text: string): void {
    void this.chat.editAndResend(this.id(), messageId, text);
  }
}