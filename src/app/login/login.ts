import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor( private as: AuthService , private router: Router) {}
  email: string = '';
  password: string = '';

  login() {
    this.as.signInWithEmailAndPassword(this.email, this.password)
      .then((userCredential) => {
        // Login successful
        this.router.navigate(['/dashboard']);
      })
      .catch((error) => {
        // Handle login error
        console.error('Login error:', error);
      });

    console.log('Login attempted with email:', this.email, 'and password:', this.password);
  }
}
