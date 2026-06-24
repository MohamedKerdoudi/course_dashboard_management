import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { ToastService } from '../../../../core/services/toast.service';
import { COURSE_CATEGORIES, COURSE_STATUSES } from '../../models/course.model';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>{{ isEditMode ? 'Edit Course' : 'Add Course' }}</h1>
        <a routerLink="/courses" class="btn btn-outline">← Back to List</a>
      </div>

      <div class="form-card">
        @if (isEditMode && !courseLoaded) {
          <div class="loading-state">
            <p>Loading course data...</p>
          </div>
        } @else {
          <form [formGroup]="courseForm" (ngSubmit)="onSubmit()" class="course-form">
            <div class="form-row">
              <div class="form-group">
                <label for="courseName">Course Name *</label>
                <input
                  id="courseName"
                  type="text"
                  formControlName="courseName"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('courseName')"
                  placeholder="Enter course name"
                />
                @if (isFieldInvalid('courseName')) {
                  <div class="error-message">
                    @if (courseForm.get('courseName')?.errors?.['required']) {
                      <span>Course name is required.</span>
                    }
                    @if (courseForm.get('courseName')?.errors?.['minlength']) {
                      <span>Minimum 3 characters required.</span>
                    }
                  </div>
                }
              </div>

              <div class="form-group">
                <label for="instructorName">Instructor Name *</label>
                <input
                  id="instructorName"
                  type="text"
                  formControlName="instructorName"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('instructorName')"
                  placeholder="Enter instructor name"
                />
                @if (isFieldInvalid('instructorName')) {
                  <div class="error-message">
                    <span>Instructor name is required.</span>
                  </div>
                }
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="category">Category *</label>
                <select
                  id="category"
                  formControlName="category"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('category')"
                >
                  <option value="">Select category</option>
                  @for (cat of categories; track cat) {
                    <option [value]="cat">{{ cat }}</option>
                  }
                </select>
                @if (isFieldInvalid('category')) {
                  <div class="error-message">
                    <span>Category is required.</span>
                  </div>
                }
              </div>

              <div class="form-group">
                <label for="status">Status *</label>
                <select
                  id="status"
                  formControlName="status"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('status')"
                >
                  <option value="">Select status</option>
                  @for (status of statuses; track status) {
                    <option [value]="status">{{ status }}</option>
                  }
                </select>
                @if (isFieldInvalid('status')) {
                  <div class="error-message">
                    <span>Status is required.</span>
                  </div>
                }
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="duration">Duration (Hours) *</label>
                <input
                  id="duration"
                  type="number"
                  formControlName="duration"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('duration')"
                  placeholder="e.g. 20"
                />
                @if (isFieldInvalid('duration')) {
                  <div class="error-message">
                    @if (courseForm.get('duration')?.errors?.['required']) {
                      <span>Duration is required.</span>
                    }
                    @if (courseForm.get('duration')?.errors?.['pattern'] || courseForm.get('duration')?.errors?.['min']) {
                      <span>Must be a number greater than 0.</span>
                    }
                  </div>
                }
              </div>

              <div class="form-group">
                <label for="price">Price ($) *</label>
                <input
                  id="price"
                  type="number"
                  formControlName="price"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('price')"
                  placeholder="e.g. 1500"
                />
                @if (isFieldInvalid('price')) {
                  <div class="error-message">
                    @if (courseForm.get('price')?.errors?.['required']) {
                      <span>Price is required.</span>
                    }
                    @if (courseForm.get('price')?.errors?.['pattern'] || courseForm.get('price')?.errors?.['min']) {
                      <span>Must be a number minimum 0.</span>
                    }
                  </div>
                }
              </div>
            </div>

            <div class="form-group">
              <label for="description">Description (Optional, max 500 characters)</label>
              <textarea
                id="description"
                formControlName="description"
                class="form-control form-textarea"
                [class.is-invalid]="isFieldInvalid('description')"
                placeholder="Enter course description"
                rows="4"
              ></textarea>
              @if (isFieldInvalid('description')) {
                <div class="error-message">
                  <span>Maximum 500 characters allowed.</span>
                </div>
              }
              <div class="char-count">
                {{ (courseForm.get('description')?.value || '').length }}/500
              </div>
            </div>

            <div class="form-actions">
              <button type="button" class="btn btn-outline" routerLink="/courses">Cancel</button>
              <button type="submit" class="btn btn-primary" [disabled]="courseForm.invalid || isSubmitting">
                {{ isSubmitting ? 'Saving...' : (isEditMode ? 'Update Course' : 'Create Course') }}
              </button>
            </div>
          </form>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 24px 16px;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .page-header h1 {
      margin: 0;
      color: #1a1a2e;
      font-size: 28px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 20px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      border: 1px solid transparent;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-primary {
      background: #3b82f6;
      color: white;
      border-color: #3b82f6;
    }
    .btn-primary:hover:not(:disabled) {
      background: #2563eb;
    }
    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .btn-outline {
      background: white;
      color: #475569;
      border-color: #e5e7eb;
    }
    .btn-outline:hover {
      border-color: #3b82f6;
      color: #3b82f6;
    }
    .form-card {
      background: white;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      padding: 32px;
    }
    .course-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    label {
      font-size: 14px;
      font-weight: 500;
      color: #374151;
    }
    .form-control {
      padding: 10px 12px;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
      background: white;
    }
    .form-control:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59,130,246,0.1);
    }
    .form-control.is-invalid {
      border-color: #ef4444;
    }
    .form-control.is-invalid:focus {
      box-shadow: 0 0 0 3px rgba(239,68,68,0.1);
    }
    .form-textarea {
      resize: vertical;
      min-height: 100px;
    }
    .error-message {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .error-message span {
      font-size: 12px;
      color: #ef4444;
    }
    .char-count {
      font-size: 12px;
      color: #94a3b8;
      text-align: right;
    }
    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      padding-top: 8px;
      border-top: 1px solid #e5e7eb;
    }
    .loading-state {
      text-align: center;
      padding: 48px;
      color: #64748b;
    }
    @media (max-width: 640px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      .page-header {
        flex-direction: column;
        gap: 12px;
        align-items: stretch;
      }
      .page-header h1 {
        text-align: center;
      }
      .form-card {
        padding: 20px 16px;
      }
    }
  `]
})
export class CourseFormComponent implements OnInit {
  courseForm: FormGroup;
  isEditMode = false;
  courseId: string | null = null;
  courseLoaded = false;
  isSubmitting = false;
  categories = COURSE_CATEGORIES;
  statuses = COURSE_STATUSES;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private toastService: ToastService
  ) {
    this.courseForm = this.fb.group({
      courseName: ['', [Validators.required, Validators.minLength(3)]],
      instructorName: ['', Validators.required],
      category: ['', Validators.required],
      status: ['', Validators.required],
      duration: ['', [Validators.required, Validators.pattern(/^\d+$/), Validators.min(1)]],
      price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/), Validators.min(0)]],
      description: ['', Validators.maxLength(500)]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.courseId = id;
        this.loadCourse(id);
      }
    });
  }

  private loadCourse(id: string): void {
    const course = this.courseService.getCourseById(id);
    if (course) {
      this.courseForm.patchValue({
        courseName: course.courseName,
        instructorName: course.instructorName,
        category: course.category,
        status: course.status,
        duration: course.duration,
        price: course.price,
        description: course.description || ''
      });
      this.courseLoaded = true;
    } else {
      this.toastService.error('Course not found');
      this.router.navigate(['/courses']);
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.courseForm.get(fieldName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  onSubmit(): void {
    if (this.courseForm.invalid) {
      Object.keys(this.courseForm.controls).forEach(key => {
        this.courseForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    const formValue = this.courseForm.value;

    const courseData = {
      courseName: formValue.courseName,
      instructorName: formValue.instructorName,
      category: formValue.category,
      status: formValue.status,
      duration: Number(formValue.duration),
      price: Number(formValue.price),
      description: formValue.description || ''
    };

    if (this.isEditMode && this.courseId) {
      this.courseService.updateCourse(this.courseId, courseData);
      this.toastService.success('Course updated successfully');
    } else {
      this.courseService.addCourse(courseData);
      this.toastService.success('Course created successfully');
    }

    this.isSubmitting = false;
    this.router.navigate(['/courses']);
  }
}
