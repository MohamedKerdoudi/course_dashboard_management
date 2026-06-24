export interface Course {
  id: string;
  courseName: string;
  instructorName: string;
  category: CourseCategory;
  duration: number;
  price: number;
  status: CourseStatus;
  description?: string;
  createdDate: Date;
}

export type CourseCategory = 'Frontend' | 'Backend' | 'Design' | 'DevOps' | 'Mobile' | 'Data Science' | 'Other';

export type CourseStatus = 'Active' | 'Draft' | 'Archived';

export const COURSE_CATEGORIES: CourseCategory[] = ['Frontend', 'Backend', 'Design', 'DevOps', 'Mobile', 'Data Science', 'Other'];

export const COURSE_STATUSES: CourseStatus[] = ['Active', 'Draft', 'Archived'];
