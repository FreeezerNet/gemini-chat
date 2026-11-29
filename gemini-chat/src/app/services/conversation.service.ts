import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Conversation, Message, Role } from '../models';
import { UserService } from './user.service';

const STORAGE_KEY = 'gemini-chat:conversations';

export function createMessage(role: Role, text: string): Message {
    return { id: crypto.randomUUID(), role, text, createdAt: new Date().toISOString() };
}

@Injectable({ providedIn: 'root' })
export class ConversationService {
    private readonly userService = inject(UserService);

    private readonly all = signal<Conversation[]>(this.load());

    readonly conversations = computed(() => {
        const user = this.userService.username();
        return this.all()
            .filter((c) => c.owner === user)
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    });

    constructor() {
        effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.all())));
    }

    getById(id: string): Conversation | undefined {
        return this.conversations().find((c) => c.id === id);
    }

    create(title: string): Conversation {
        const owner = this.userService.username();
        if (!owner) {
            throw new Error('No user signed in');
        }
        const conversation: Conversation = {
            id: crypto.randomUUID(),
            title,
            owner,
            createdAt: new Date().toISOString(),
            messages: [],
        };
        this.all.update((list) => [...list, conversation]);
        return conversation;
    }

    remove(id: string): void {
        this.all.update((list) => list.filter((c) => c.id !== id));
    }

    addMessage(conversationId: string, message: Message): Message[] {
        let messages: Message[] = [];
        this.all.update((list) =>
            list.map((c) => {
                if (c.id !== conversationId) return c;
                messages = [...c.messages, message];
                return { ...c, messages };
            }),
        );
        return messages;
    }

    replaceFrom(conversationId: string, messageId: string, message: Message): Message[] {
        let messages: Message[] = [];
        this.all.update((list) =>
        list.map((c) => {
            if (c.id !== conversationId) return c;
            const index = c.messages.findIndex((m) => m.id === messageId);
            messages = index === -1 ? [...c.messages, message] : [...c.messages.slice(0, index), message];
            return { ...c, messages };
        }),
        );
        return messages;
    }

    search(term: string): Conversation[] {
        const keyword = term.trim().toLowerCase();
        if (!keyword) return this.conversations();
        return this.conversations().filter(
            (c) =>
                c.title.toLowerCase().includes(keyword) ||
                c.messages.some((m) => m.text.toLowerCase().includes(keyword)),
        );
    }

    private load(): Conversation[] {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? (JSON.parse(raw) as Conversation[]) : [];
        } catch {
            return [];
        }
    }
}