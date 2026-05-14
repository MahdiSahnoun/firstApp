import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatInputModule, FormsModule, ReactiveFormsModule, MatDialogModule, MatPaginatorModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 // protected readonly title = 'firstApp';
 /*// protected readonly title = 'firstApp';
 constructor(private router: Router) {}
 isLogin: boolean = false;

 ngOnInit() {
  this.router.events.subscribe(()=>{
    this.isLogin=this.router.url.includes('login');
    console.log(this.isLogin);
  });
 }*/
}