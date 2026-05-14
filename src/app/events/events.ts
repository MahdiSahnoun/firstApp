import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { Evt } from '../../models/Evt';
import { EventService } from '../../services/event.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { EvtCreateComp } from '../evt-create-comp/evt-create-comp';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MList } from '../m-list/m-list';

@Component({
  selector: 'app-events',
  imports: [CommonModule, MatTableModule, MatFormFieldModule, MatInputModule, MatIconModule, MatSortModule, MatPaginatorModule],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events implements AfterViewInit {
  displayedColumns: string[] = ['id', 'Titre', 'dateDebut', 'dateFin', 'description', 'image', 'ACTION'];
  dataSource = new MatTableDataSource<Evt>([]);

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private e: EventService, private dialog: MatDialog) {}

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  ngOnInit(): void {
    this.e.getAllEvents().subscribe({
      next: (res) => {
        this.dataSource.data = res;
      },
    });
  }
    applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  open() {
    let x=this.dialog.open(EvtCreateComp);
    x.afterClosed().subscribe({
      next: (data) => {
        if(data) {
          this.e.addEvent(data).subscribe({
            next: (newEvt) => {
              this.dataSource.data = [...this.dataSource.data, newEvt];
            }
          })
        }
      }
    })
  }

  delete(id: string) {
    this.e.deleteEvent(id).subscribe({
      next: () => {
        this.dataSource.data = this.dataSource.data.filter(evt => evt.id !== id);
      }
    });
  }
//appel boite n'est pas besoin de route
edit(id: string) {
  const param = new MatDialogConfig();
  param.data = id;

  let x = this.dialog.open(EvtCreateComp, param);

  x.afterClosed().subscribe((res) => {
    if (res) {
      this.e.updateEvent(res, id).subscribe({
        next: () => {
          this.dataSource.data = this.dataSource.data.map(evt =>
            evt.id === id ? { ...evt, ...res } : evt
          );
        }
      });
    }
  });
}


  view(evt: Evt) {
    this.dialog.open(EvtCreateComp, { data: { ...evt, readOnly: true } });
  }
 
  openAssing(evt:Evt){
    const dialogR=new MatDialogConfig();
    dialogR.data=evt;
    let d=this.dialog.open(MList, dialogR);
  }

}
  // open() {
  //   let x=this.dialog.open(EvtCreateComp);
  //   x.afterClosed().subscribe({
  //     next: (data) => {
  //       if(data) {
  //         this.e.addEvent(data).subscribe(
  //            () => {
  //             this.e.getAllEvents().subscribe({//je peux le faire dans le fetch
  //               next: (res) => {
  //                 this.dataSource.data = res;
  //               }
  //             })
  //           }
  //         )
  //       }
  //     }
  //   })
  // }