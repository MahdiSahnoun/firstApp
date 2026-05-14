import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Evt } from "../models/Evt";

@Injectable({
    providedIn: 'root'
})
export class EventService {
    openCreateDialog() {
      throw new Error('Method not implemented.');
    }
    constructor(private httpClient: HttpClient) {}

    getAllEvents(): Observable<Evt[]> {
        return this.httpClient.get<Evt[]>('http://localhost:3000/EVTS');
    }

    getEventById(id: string): Observable<Evt> {
        return this.httpClient.get<Evt>(`http://localhost:3000/EVTS/${id}`);
    }

    addEvent(evt: Evt): Observable<Evt> {
        return this.httpClient.post<Evt>('http://localhost:3000/EVTS', evt);
    }

    updateEvent(res: Evt,id:string): Observable<void> {
       return this.httpClient.put<void>(`http://localhost:3000/EVTS/${id}`, res);
    }

    deleteEvent(id: string): Observable<void> {
        return this.httpClient.delete<void>(`http://localhost:3000/EVTS/${id}`);
    }
}