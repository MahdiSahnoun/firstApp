import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { member } from "../models/member";
import { Observable } from "rxjs";
@Injectable({
    providedIn:'root'

})
//docorateur qui permet de declarer que le service a 
export class MemberService{
    constructor( private httpClient:HttpClient){}
   GetallMembers():Observable<member[]>{
    //envoi requete get
    return this.httpClient.get<member[]>('http://localhost:3000/members')
   }
   GetMemberById(id:string):Observable<member>{
    return this.httpClient.get<member>(`http://localhost:3000/members/${id}`)
   }
    AjouterMember(member:member):Observable<void> {//les donne eli bch yjiwoni void
        return this.httpClient.post<void>('http://localhost:3000/members',member)
    }
    ModifierMember(member:member):Observable<member> {
        return this.httpClient.put<member>(`http://localhost:3000/members/${member.id}`,member)
    }
    SupprimerMember(id:string):Observable<void>{
        return this.httpClient.delete<void>(`http://localhost:3000/members/${id}`)
    }
    updateMember1(member: member): Observable<void> {
        return this.httpClient.put<void>(`http://localhost:3000/members/${member.id}`, member);
      }
    updateMember2(id: string, member: member): Observable<void> {
        return this.httpClient.patch<void>(`http://localhost:3000/members/${id}`, member);
      }

}