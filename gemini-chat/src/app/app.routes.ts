import { Routes } from '@angular/router';
import { userGuard } from './user.guard';
import { HomePage } from './pages/home-page/home-page';
import { ConversationListPage } from './pages/conversation-list-page/conversation-list-page';
import { ConversationPage } from './pages/conversation-page/conversation-page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Gemini Chat' },
  { path: 'conversations', component: ConversationListPage, canActivate: [userGuard], title: 'Conversations' },
  { path: 'conversations/:id', component: ConversationPage, canActivate: [userGuard], title: 'Conversation' },
  { path: '**', redirectTo: '' },
];