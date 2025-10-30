import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../../../interfaces/course.interface';

@Injectable({
  providedIn: 'root',
})
export class CoursesService {
  private readonly apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getList(start: number = 0, count: number = 10, searchQuery?: string): Observable<Course[]> {
    if (searchQuery && searchQuery.trim()) {
      const query = encodeURIComponent(searchQuery.trim());
      return this.http.get<Course[]>(`${this.apiUrl}/courses?q=${query}&_start=${start}&_limit=${count}`);
    } else {
       return this.http.get<Course[]>(`${this.apiUrl}/courses?_start=${start}&_limit=${count}`);
    }
  }

  getById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/courses/${id}`);
  }

  createCourse(newCourse: Omit<Course, 'id'>): Observable<Course> {
    return this.http.post<Course>(`${this.apiUrl}/courses`, newCourse);
  }

  updateCourse(updated: Course): Observable<Course> {
    return this.http.put<Course>(`${this.apiUrl}/courses/${updated.id}`, updated);
  }

  removeCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/courses/${id}`);
  }
}
