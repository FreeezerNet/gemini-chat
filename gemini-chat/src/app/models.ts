export type Role = 'user' | 'model';

export interface Message {
    id: string;
    role: Role;
    text: string;
    createdAt: string;
}

export interface Conversation {
    id: string;
    title: string;
    owner: string;
    createdAt: string;
    messages: Message[];
}

export interface ChatError {
    conversationId: string;
    message: string;
}