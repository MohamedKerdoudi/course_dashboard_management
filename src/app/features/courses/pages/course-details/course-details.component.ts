import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Course Details</h1>
        <a routerLink="/courses" class="btn btn-outline">← Back to List</a>
      </div>

      @if (!course) {
        <div class="loading-state">
          <p>Loading course details...</p>
        </div>
      } @else {
        <div class="details-card">
          <div class="details-header">
            <h2>{{ course.courseName }}</h2>
            <span class="badge badge-{{ course.status.toLowerCase() }}">{{ course.status }}</span>
          </div>

          <div class="details-grid">
            <div class="detail-item">
              <span class="detail-label">Instructor</span>
              <span class="detail-value">{{ course.instructorName }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Category</span>
              <span class="detail-value">
                <span class="badge badge-category">{{ course.category }}</span>
              </span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Duration</span>
              <span class="detail-value">{{ course.duration }} hours</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Price</span>
              <span class="detail-value price">{{ course.price | currency:'USD':'symbol':'1.0-0' }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Created Date</span>
              <span class="detail-value">{{ course.createdDate | date:'fullDate' }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Course ID</span>
              <span class="detail-value id">{{ course.id }}</span>
            </div>
          </div>

          @if (course.description) {
            <div class="description-section">
              <h3>Description</h3>
              <p>{{ course.description }}</p>
            </div>
          }

          <div class="details-actions">
            <a [routerLink]="['/courses', course.id, 'edit']" class="btn btn-primary">
              ✏️ Edit Course
            </a>
            <a routerLink="/courses" class="btn btn-outline">Back to List</a>
          </div>
        </div>
      }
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
    .btn-primary:hover {
      background: #2563eb;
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
    .details-card {
      background: white;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      padding: 32px;
    }
    .details-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid #e5e7eb;
    }
    .details-header h2 {
      margin: 0;
      color: #1a1a2e;
      font-size: 24px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 500;
    }
    .badge-category {
      background: #ede9fe;
      color: #6d28d9;
    }
    .badge-active {
      background: #dcfce7;
      color: #15803d;
    }
    .badge-draft {
      background: #fef9c3;
      color: #a16207;
    }
    .badge-archived {
      background: #f1f5f9;
      color: #64748b;
    }
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 24px;
    }
    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .detail-label {
      font-size: 12px;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .detail-value {
      font-size: 16px;
      color: #1a1a2e;
    }
    .detail-value.price {
      font-weight: 600;
      color: #059669;
    }
    .detail-value.id {
      font-size: 13px;
      color: #94a3b8;
      font-family: monospace;
    }
    .description-section {
      margin-bottom: 24px;
      padding-top: 16px;
      border-top: 1px solid #e5e7eb;
    }
    .description-section h3 {
      margin: 0 0 12px 0;
      color: #1a1a2e;
      font-size: 18px;
    }
    .description-section p {
      margin: 0;
      color: #475569;
      line-height: 1.6;
    }
    .details-actions {
      display: flex;
      gap: 12px;
      padding-top: 16px;
      border-top: 1px solid #e5e7eb;
    }
    .loading-state {
      text-align: center;
      padding: 48px;
      color: #64748b;
    }
    @media (max-width: 640px) {
      .details-grid {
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
      .details-header {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
      }
      .details-card {
        padding: 20px 16px;
      }
    }
  `]
})
export class CourseDetailsComponent implements OnInit {
  course: Course | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.course = this.courseService.getCourseById(id) || null;
        if (!this.course) {
          this.router.navigate(['/courses']);
        }
      }
    });
  }
}
