import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, Router } from '@angular/router';
import { member } from '../../models/member';
import { MemberService } from '../../services/member.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-member',
  templateUrl: './member.html',
  styleUrl: './member.css',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatIconModule, MatButtonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MemberComponent implements OnInit {
  //injection de dependances
  //la creation de l'instance et son utilisation
  //angular  utilse 2 patron singleton et **observable**
  //singleton : une seule instance pour toute l'application pourqoui ? pour economiser la memoire et partager les données entre les composants
  //factory : une nouvelle instance a chaque fois qu'on en a besoin
  constructor(private ms:MemberService, private cdr: ChangeDetectorRef, private dialog: MatDialog, private router: Router){}
  
  ngOnInit(): void {
    this.ms.GetallMembers().subscribe({
      next:(res)=>{
        this.dataSource=res;
        this.cdr.markForCheck();
      }
    });
  }
  
  displayedColumns: string[] = ['id', 'cin', 'name', 'type','createDate','actions'];
  dataSource:member[]=[]

  view(element: member): void {
    console.log('View:', element);
  }

  edit(id: string): void {
    this.router.navigate(['/edit', id]);
  }

delete(id: string): void {
  //console.log('Delete:', id);
  //lancer la boite de dialogue de confirmation
  //if (click) = confirmer la suppression
 let dialogRef = this.dialog.open(ConfirmDialog, {
  height: '200px',
  width: '300px',
});
dialogRef.afterClosed().subscribe(result => {
  if (result) {

  this.ms.SupprimerMember(id).subscribe({
    next: () => {
     // dialogRef.close();
      console.log('member supprimé');
      this.loadMembers();
    },
  });
  }
});
}

private loadMembers(): void {
  this.ms.GetallMembers().subscribe({
    next: (res) => {
      this.dataSource = res;
      this.cdr.markForCheck();
    },
    error: (err) => {
      console.error('Erreur lors du chargement des membres:', err);
    }
  });
}
}