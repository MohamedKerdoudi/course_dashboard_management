import { Injectable, signal } from '@angular/core';
import { Course, COURSE_CATEGORIES } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private readonly STORAGE_KEY = 'courses';
  private coursesSignal = signal<Course[]>([]);
  readonly courses = this.coursesSignal.asReadonly();
  private errorSignal = signal<string | null>(null);
  readonly error = this.errorSignal.asReadonly();
  private loadingSignal = signal<boolean>(false);
  readonly loading = this.loadingSignal.asReadonly();

  constructor() {
    this.loadCourses();
  }

  private loadCourses(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed: Course[] = JSON.parse(stored);
        this.coursesSignal.set(parsed.map(c => ({
          ...c,
          createdDate: new Date(c.createdDate)
        })));
      } else {
        this.seedData();
      }
    } catch (err) {
      this.errorSignal.set('Failed to load courses from storage.');
      this.coursesSignal.set([]);
    } finally {
      this.loadingSignal.set(false);
    }
  }

  private saveCourses(courses: Course[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(courses));
      this.coursesSignal.set(courses);
      this.errorSignal.set(null);
    } catch (err) {
      this.errorSignal.set('Failed to save courses to storage.');
    }
  }

  getCourseById(id: string): Course | undefined {
    return this.coursesSignal().find(c => c.id === id);
  }

  addCourse(course: Omit<Course, 'id' | 'createdDate'>): void {
    this.loadingSignal.set(true);
    try {
      const newCourse: Course = {
        ...course,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
        createdDate: new Date()
      };
      const updated = [...this.coursesSignal(), newCourse];
      this.saveCourses(updated);
    } finally {
      this.loadingSignal.set(false);
    }
  }

  updateCourse(id: string, course: Partial<Course>): void {
    this.loadingSignal.set(true);
    try {
      const updated = this.coursesSignal().map(c =>
        c.id === id ? { ...c, ...course } : c
      );
      this.saveCourses(updated);
    } finally {
      this.loadingSignal.set(false);
    }
  }

  deleteCourse(id: string): void {
    this.loadingSignal.set(true);
    try {
      const updated = this.coursesSignal().filter(c => c.id !== id);
      this.saveCourses(updated);
    } finally {
      this.loadingSignal.set(false);
    }
  }

  private seedData(): void {
    const sampleCourses: Omit<Course, 'id'>[] = [
      {
        courseName: 'Angular Fundamentals',
        instructorName: 'Ahmed Ali',
        category: 'Frontend',
        duration: 20,
        price: 1500,
        status: 'Active',
        description: 'Learn the fundamentals of Angular framework including components, services, routing, and forms.',
        createdDate: new Date('2026-06-01')
      },
      {
        courseName: 'React Masterclass',
        instructorName: 'Sara Benali',
        category: 'Frontend',
        duration: 25,
        price: 1800,
        status: 'Active',
        description: 'Deep dive into React ecosystem, hooks, state management, and testing.',
        createdDate: new Date('2026-05-15')
      },
      {
        courseName: 'Node.js Backend Development',
        instructorName: 'Youssef El Fassi',
        category: 'Backend',
        duration: 30,
        price: 2000,
        status: 'Active',
        description: 'Build scalable backend applications with Node.js, Express, and MongoDB.',
        createdDate: new Date('2026-04-20')
      },
      {
        courseName: 'UI/UX Design Principles',
        instructorName: 'Fatima Zahra',
        category: 'Design',
        duration: 15,
        price: 1200,
        status: 'Draft',
        description: 'Master the principles of user interface and user experience design.',
        createdDate: new Date('2026-03-10')
      },
      {
        courseName: 'DevOps with Docker & Kubernetes',
        instructorName: 'Hassan El Omari',
        category: 'DevOps',
        duration: 35,
        price: 2500,
        status: 'Archived',
        description: 'Learn containerization and orchestration with Docker and Kubernetes.',
        createdDate: new Date('2026-02-01')
      }
    ];

    const courses: Course[] = sampleCourses.map(c => ({
      ...c,
      id: this.generateId()
    }));

    this.saveCourses(courses);
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 5);
  }
}
