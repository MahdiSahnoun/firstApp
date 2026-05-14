import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { provideNativeDateAdapter } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-evt-create-comp',
  providers: [provideNativeDateAdapter()],
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatTableModule, MatSortModule, MatPaginatorModule],
  templateUrl: './evt-create-comp.html',
  styleUrl: './evt-create-comp.css',
})
export class EvtCreateComp implements OnInit{

  description: string = 'Create Event';
  constructor(private dialogRef: MatDialogRef<EvtCreateComp>,private ES:EventService,
    @Inject(MAT_DIALOG_DATA) data:any)
    { if(data){
      this.ES.getEventById(data).subscribe((E)=>{
      this.form=new FormGroup({
        Titre: new FormControl(E.Titre),
        dateDebut: new FormControl(E.dateDebut),
        dateFin: new FormControl(E.dateFin),
        description: new FormControl(E.description),
        image: new FormControl(E.image)
        })
      })
    }
    else{
      this.form = new FormGroup({
      Titre: new FormControl(''),
      dateDebut: new FormControl<Date | null>(null),
      dateFin: new FormControl<Date | null>(null),
      description: new FormControl(''),
      image: new FormControl('')
    });
    } }
  form!: FormGroup;
  dataSource = new MatTableDataSource<any>([]);

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {
  }

  formatDate(date: Date | null): string {
    if (!date) return '';
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  }

  save() {
    const data = {
      ...this.form.value,
      dateDebut: this.formatDate(this.form.value.dateDebut),
      dateFin: this.formatDate(this.form.value.dateFin)
    };
    this.dialogRef.close(data);
  }

  close() {
    this.dialogRef.close();
  }
}

// import { Component } from '@angular/core';
// import { Form, FormControl, FormGroup } from '@angular/forms';
// import { MatDialog, MatDialogRef } from '@angular/material/dialog';

// @Component({
//   selector: 'app-evt-create-comp',
//   imports: [],
//   templateUrl: './evt-create-comp.html',
//   styleUrl: './evt-create-comp.css',
// })
// export class EvtCreateComp {

//   constructor(private dialogRef: MatDialogRef<EvtCreateComp>) { }//forcage de type de boite de dialogue 
//   //decalartion de formulaire de creation d'evenement
//   form!:FormGroup
//   ngOnInit(): void {
//     this.form = new FormGroup({
//       //initialisation des champs du formulaire
//       Titre: new FormControl(''),
//       DateDebut: new FormControl(''),
//       DateFin: new FormControl(''),
//       Description: new FormControl(''),
//       Image: new FormControl('')
//     })
// }
//   //init form
//   //save()
//   save() {
//     //recuperation des valeurs du formulaire
//     const formData = this.form.value;
//     this.dialogRef.close(formData);
//   }
//   //close()
//   close() {
//     this.dialogRef.close();
//   }
// }