import { Component, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-message-form',
  imports: [ReactiveFormsModule],
  templateUrl: './message-form.html',
  styleUrl: './message-form.css',
})
export class MessageForm {
  readonly disabled = input(false);
  readonly send = output<string>();

  protected readonly form = new FormGroup({
    text: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)], // at least one non-space character
    }),
  });

  submit(): void {
    const text = this.form.controls.text.value.trim();
    if (!text || this.disabled()) return;
    this.send.emit(text);
    this.form.reset();
  }

  /** Enter sends, Shift+Enter adds a new line. */
  onEnter(event: Event): void {
    const keyEvent = event as KeyboardEvent;
    if (keyEvent.shiftKey) return;
    keyEvent.preventDefault();
    this.submit();
  }
}