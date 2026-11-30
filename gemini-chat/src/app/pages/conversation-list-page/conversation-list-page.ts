import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConversationItem } from '../../components/conversation-item/conversation-item';
import { SearchBox } from '../../components/search-box/search-box';
import { ConversationService } from '../../services/conversation.service';

@Component({
  selector: 'app-conversation-list-page',
  imports: [ReactiveFormsModule, SearchBox, ConversationItem],
  templateUrl: './conversation-list-page.html',
  styleUrl: './conversation-list-page.css',
})
export class ConversationListPage {
  private readonly conversationService = inject(ConversationService);
  private readonly router = inject(Router);

  protected readonly searchTerm = signal('');
  protected readonly results = computed(() => this.conversationService.search(this.searchTerm()));

  protected readonly form = new FormGroup({
    title: new FormControl('', { nonNullable: true }),
  });

  create(): void {
    const title = this.form.controls.title.value.trim() || 'New conversation';
    const conversation = this.conversationService.create(title);
    this.form.reset();
    this.router.navigate(['/conversations', conversation.id]);
  }

  remove(id: string): void {
    if (confirm('Delete this conversation?')) {
      this.conversationService.remove(id);
    }
  }
}