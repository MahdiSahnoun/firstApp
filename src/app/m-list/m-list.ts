import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MemberComponent } from '../member/member.component';
import { MemberService } from '../../services/member.service';

@Component({
  selector: 'app-m-list',
  imports: [], // Add MemberComponent here if needed or any other modules
  templateUrl: './m-list.html',
  styleUrl: './m-list.css',
})
export class MList {
  EVtrecu: any;
  tabMembers: any[] = [];

  constructor(
    private dialogRef: MatDialogRef<MList>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private ms: MemberService
  ) {
    this.EVtrecu = data;
    console.log(this.EVtrecu);
    this.ms.GetallMembers().subscribe((response)=>{
      this.tabMembers=response;
    });
  }

}
