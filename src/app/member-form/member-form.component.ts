import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MemberService } from '../../services/member.service';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.html',
  styleUrls: ['./member-form.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule]
})
export class MemberFormComponent implements OnInit {
  //declaration de form
  form!: FormGroup;
  idcourant: string = ''
  isEditMode: boolean = false;
  constructor(private MS: MemberService, private router: Router, private activatedRoute: ActivatedRoute,) {

  }
  //initialisation de form
  ngOnInit() {
    this.idcourant = this.activatedRoute.snapshot.params['id']
    if (this.idcourant) {
      this.isEditMode = true;
      this.MS.GetMemberById(this.idcourant).subscribe((m)=>{
        this.form = new FormGroup({
        cin: new FormControl(m.cin),
        name: new FormControl(m.name),
        type: new FormControl(m.type),
        createDate: new FormControl(m.createDate)
      })
      })
    }
    //recuperer id de la route
    else {
      this.isEditMode = false;
      this.form = new FormGroup({
        cin: new FormControl(null),
        name: new FormControl(null),
        type: new FormControl(null),
        createDate: new FormControl(null)
      })
    }
  }
  sub() {
    console.log(this.form.value)
    if (this.idcourant) {
      this.MS.updateMember1({...this.form.value, id: this.idcourant}).subscribe(() => {
        this.router.navigate([''])
      })
    }
    else {

    this.MS.AjouterMember(this.form.value).subscribe(() => {
      this.router.navigate([''])
    })
  }
  }
}
