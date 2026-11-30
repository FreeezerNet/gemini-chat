import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conversation } from '../../models';

@Component({
  selector: 'app-conversation-item',
  imports: [RouterLink, DatePipe],
  templateUrl: './conversation-item.html',
  styleUrl: './conversation-item.css',
})
export class ConversationItem {
  readonly conversation = input.required<Conversation>();
  readonly remove = output<void>();
}