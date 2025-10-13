import { Injectable } from '@angular/core';
import { Course } from '../../../interfaces/course.interface';

@Injectable({
  providedIn: 'root',
})
export class CoursesService {
  private courses: Course[] = [
    {
      id: 1,
      title: 'Reprehenderit est veniam elit',
      creationDate: new Date(2025, 10, 18),
      duration: 210,
      topRated: true,
      description:
        'Consectetur veniam non nulla in laboris minim ipsum. Dolor aliqua irure sint do irure magna tempor culpa quis.',
    },
    {
      id: 2,
      title: 'Мagna Excepteur aute Deserunt',
      creationDate: new Date(2025, 9, 1),
      duration: 140,
      description:
        'Sunt culpa officia minim commodo eiusmod irure sunt nostrud. Mollit aliquip id occaecat officia proident.',
    },
    {
      id: 3,
      title: 'Мagna Excepteur aute Deserunt',
      creationDate: new Date(2023, 2, 18),
      duration: 140,
      topRated: true,
      description:
        'Sunt culpa officia minim commodo eiusmod irure sunt nostrud. Mollit aliquip id occaecat officia proident.',
    },
  ];

  constructor() {}

  getList(): Course[] {
    return this.courses;
  }

  createCourse(newCourse: Course): Course {
    this.courses.push({ ...newCourse });
    return newCourse;
  }

  getById(id: number): Course | undefined {
    return this.courses.find(c => c.id === id);
  }

  updateCourse(updated: Course): boolean {
    const idx = this.courses.findIndex(c => c.id === updated.id);
    if (idx === -1) return false;
    this.courses[idx] = { ...this.courses[idx], ...updated };
    return true;
  }

  removeCourse(id: number): boolean {
    const before = this.courses.length;
    this.courses = this.courses.filter(c => c.id !== id);
    if (this.courses.length === before) return false;
    return true;
  }
}
