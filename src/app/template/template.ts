import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-template',
  imports: [RouterOutlet, RouterLink, MatIcon, MatMenuModule, MatSidenavModule, MatToolbarModule, MatListModule, MatButtonModule],
  templateUrl: './template.html',
  styleUrl: './template.css',
})
export class Template {
  constructor( private as:AuthService,private router:Router) {}
  logout(){
    this.as.signOut().then(()=>{
      console.log('Logout successful');
      this.router.navigate(['/login']);
    });

  }

}
