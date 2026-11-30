import { Component, computed, input, signal } from '@angular/core';
import hljs from 'highlight.js/lib/common';

@Component({
  selector: 'app-code-block',
  templateUrl: './code-block.html',
  styleUrl: './code-block.css',
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly lang = input('');

  protected readonly copied = signal(false);

  protected readonly highlighted = computed(() => {
    const lang = this.lang();
    return lang && hljs.getLanguage(lang)
      ? hljs.highlight(this.code(), { language: lang }).value
      : hljs.highlightAuto(this.code()).value;
  });

  async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}