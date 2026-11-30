import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-home-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  protected readonly currentUser = this.userService.username;

  protected readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2), Validators.maxLength(30)],
    }),
  });

  submit(): void {
    const name = this.form.controls.name.value.trim();
    if (this.form.invalid || name.length < 2) {
      this.form.markAllAsTouched();
      return;
    }
    this.userService.login(name);
    this.router.navigate(['/conversations']);
  }
}