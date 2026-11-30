import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly userService = inject(UserService);
  private readonly router = inject(Router);

  changeUser(): void {
    this.userService.logout();
    this.router.navigate(['/']);
  }
}