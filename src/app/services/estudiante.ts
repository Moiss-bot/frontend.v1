import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante';

@Injectable({
  providedIn: 'root',
})
export class EstudianteService {
  private http = inject(HttpClient);
  private base = 'http://localhost:9090/api/v1/estudiantes';

  listar(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.base);
  }

  crear(dto: Estudiante): Observable<Estudiante> {
    return this.http.post<Estudiante>(this.base, dto);
  }

  actualizar(id: number, dto: Estudiante): Observable<Estudiante> {
    return this.http.put<Estudiante>(`${this.base}/${id}`, dto);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}