import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CoursesService } from './courses.service';
import { Course } from '../../../interfaces/course.interface';

describe('CoursesService', () => {
  let service: CoursesService;
  let httpMock: HttpTestingController;

  const mockCourse: Course = {
    id: 1,
    title: 'Test Course',
    description: 'Test Description',
    duration: 120,
    creationDate: new Date('2024-01-01'),
    topRated: false,
    authors: ['Author 1', 'Author 2']
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CoursesService]
    });
    service = TestBed.inject(CoursesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getList', () => {
    it('should fetch courses list without search query', () => {
      const mockCourses: Course[] = [mockCourse];

      service.getList(0, 10).subscribe(courses => {
        expect(courses).toEqual(mockCourses);
      });

      const req = httpMock.expectOne('http://localhost:3000/courses?_start=0&_limit=10');
      expect(req.request.method).toBe('GET');
      req.flush(mockCourses);
    });

    it('should fetch courses list with search query', () => {
      const mockCourses: Course[] = [mockCourse];
      const searchQuery = 'test';

      service.getList(0, 10, searchQuery).subscribe(courses => {
        expect(courses).toEqual(mockCourses);
      });

      const req = httpMock.expectOne(`http://localhost:3000/courses?q=${encodeURIComponent(searchQuery)}&_start=0&_limit=10`);
      expect(req.request.method).toBe('GET');
      req.flush(mockCourses);
    });

    it('should handle pagination correctly', () => {
      const mockCourses: Course[] = [mockCourse];

      service.getList(10, 10).subscribe(courses => {
        expect(courses).toEqual(mockCourses);
      });

      const req = httpMock.expectOne('http://localhost:3000/courses?_start=10&_limit=10');
      expect(req.request.method).toBe('GET');
      req.flush(mockCourses);
    });
  });

  describe('getById', () => {
    it('should fetch course by id', () => {
      service.getById(1).subscribe(course => {
        expect(course).toEqual(mockCourse);
      });

      const req = httpMock.expectOne('http://localhost:3000/courses/1');
      expect(req.request.method).toBe('GET');
      req.flush(mockCourse);
    });
  });

  describe('createCourse', () => {
    it('should create a new course', () => {
      const newCourse: Omit<Course, 'id'> = {
        title: 'New Course',
        description: 'New Description',
        duration: 90,
        creationDate: new Date('2024-01-02'),
        topRated: false,
        authors: ['Author 1']
      };

      service.createCourse(newCourse).subscribe(course => {
        expect(course).toEqual({ ...newCourse, id: 1 });
      });

      const req = httpMock.expectOne('http://localhost:3000/courses');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newCourse);
      req.flush({ ...newCourse, id: 1 });
    });
  });

  describe('updateCourse', () => {
    it('should update an existing course', () => {
      const updatedCourse: Course = { ...mockCourse, title: 'Updated Title' };

      service.updateCourse(updatedCourse).subscribe(course => {
        expect(course).toEqual(updatedCourse);
      });

      const req = httpMock.expectOne(`http://localhost:3000/courses/${updatedCourse.id}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updatedCourse);
      req.flush(updatedCourse);
    });
  });

  describe('removeCourse', () => {
    it('should delete a course', () => {
      service.removeCourse(1).subscribe(() => {
        expect(true).toBeTruthy();
      });

      const req = httpMock.expectOne('http://localhost:3000/courses/1');
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});

