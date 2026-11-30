import { Component, computed, input } from '@angular/core';
import { marked, type Token, type Tokens } from 'marked';
import { CodeBlock } from '../code-block/code-block';

type Segment =
  | { kind: 'html'; html: string }
  | { kind: 'code'; code: string; lang: string };

@Component({
  selector: 'app-markdown-view',
  imports: [CodeBlock],
  templateUrl: './markdown-view.html',
  styleUrl: './markdown-view.css',
})
export class MarkdownView {
  readonly text = input.required<string>();

  /** Splits the Markdown into HTML parts and code blocks (code blocks get a Copy button). */
  protected readonly segments = computed<Segment[]>(() => {
    const tokens = marked.lexer(this.text());
    const segments: Segment[] = [];
    let buffer: Token[] = [];

    const flush = (): void => {
      if (buffer.length > 0) {
        segments.push({ kind: 'html', html: marked.parser(buffer) });
        buffer = [];
      }
    };

    for (const token of tokens) {
      if (token.type === 'code') {
        flush();
        const code = token as Tokens.Code;
        segments.push({ kind: 'code', code: code.text, lang: (code.lang ?? '').split(' ')[0] });
      } else {
        buffer.push(token);
      }
    }
    flush();
    return segments;
  });
}