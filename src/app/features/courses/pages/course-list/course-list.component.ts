import { Component, computed, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { ToastService } from '../../../../core/services/toast.service';
import { COURSE_STATUSES } from '../../models/course.model';
import { CourseTableComponent, SortDirection, SortEvent } from '../../components/course-table/course-table.component';
import { ConfirmationModalComponent } from '../../../../shared/components/confirmation-modal/confirmation-modal.component';
import { LoadingSkeletonComponent } from '../../../../shared/components/loading-skeleton/loading-skeleton.component';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    CourseTableComponent,
    ConfirmationModalComponent,
    LoadingSkeletonComponent
  ],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Courses</h1>
        <a routerLink="/courses/new" class="btn btn-primary">
          + Add Course
        </a>
      </div>

      <div class="filters-bar">
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by course name..."
            [ngModel]="searchTerm()"
            (ngModelChange)="onSearchChange($event)"
            class="search-input"
          />
        </div>
        <div class="filter-select">
          <select [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event); currentPage.set(1)" class="select-input">
            <option value="">All Statuses</option>
            @for (status of statuses; track status) {
              <option [value]="status">{{ status }}</option>
            }
          </select>
        </div>
      </div>

      @if (loading()) {
        <app-loading-skeleton type="table" />
      } @else if (error()) {
        <div class="error-state">
          <span class="error-icon">⚠️</span>
          <p>{{ error() }}</p>
          <button class="btn btn-secondary" (click)="retry()">Retry</button>
        </div>
      } @else {
        <div class="table-wrapper">
          <div class="pagination-info">
            <span>Showing {{ paginatedCourses().length }} of {{ filteredCourses().length }} courses</span>
          </div>

          <app-course-table
            [courses]="paginatedCourses()"
            [sortColumn]="sortColumn()"
            [sortDirection]="sortDirection()"
            (view)="onView($event)"
            (edit)="onEdit($event)"
            (delete)="onDeleteTriggered($event)"
            (sort)="onSort($event)"
          />

          @if (totalPages() > 1) {
            <div class="pagination">
              <button
                class="btn btn-sm btn-outline"
                [disabled]="currentPage() === 1"
                (click)="goToPage(currentPage() - 1)"
              >
                Previous
              </button>
              @for (page of pages(); track page) {
                <button
                  class="btn btn-sm"
                  [class.btn-primary]="page === currentPage()"
                  [class.btn-outline]="page !== currentPage()"
                  (click)="goToPage(page)"
                >
                  {{ page }}
                </button>
              }
              <button
                class="btn btn-sm btn-outline"
                [disabled]="currentPage() === totalPages()"
                (click)="goToPage(currentPage() + 1)"
              >
                Next
              </button>
            </div>
          }
        </div>
      }
    </div>

    <app-confirmation-modal
      [visible]="showDeleteModal"
      title="Delete Course"
      [message]="deleteMessage"
      confirmText="Delete"
      (confirm)="onDeleteConfirmed()"
      (cancel)="onDeleteCancelled()"
    />
  `,
  styles: [`
    .page-container {
      max-width: 1200px;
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
    .btn-secondary {
      background: #f1f5f9;
      color: #475569;
      border-color: #e5e7eb;
    }
    .btn-secondary:hover {
      background: #e2e8f0;
    }
    .btn-sm {
      padding: 6px 12px;
      font-size: 13px;
    }
    .btn-outline {
      background: white;
      color: #475569;
      border-color: #e5e7eb;
    }
    .btn-outline:hover:not(:disabled) {
      border-color: #3b82f6;
      color: #3b82f6;
    }
    .btn-outline:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .filters-bar {
      display: flex;
      gap: 12px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .search-box {
      flex: 1;
      min-width: 200px;
      display: flex;
      align-items: center;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 0 12px;
    }
    .search-icon {
      font-size: 16px;
      margin-right: 8px;
    }
    .search-input {
      flex: 1;
      border: none;
      outline: none;
      padding: 10px 0;
      font-size: 14px;
      background: transparent;
    }
    .filter-select {
      min-width: 180px;
    }
    .select-input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      background: white;
      cursor: pointer;
    }
    .select-input:focus {
      border-color: #3b82f6;
    }
    .table-wrapper {
      margin-top: 8px;
    }
    .pagination-info {
      margin-bottom: 12px;
      color: #64748b;
      font-size: 14px;
    }
    .pagination {
      display: flex;
      gap: 6px;
      justify-content: center;
      margin-top: 20px;
    }
    .error-state {
      text-align: center;
      padding: 48px;
      color: #ef4444;
    }
    .error-icon {
      font-size: 48px;
      display: block;
      margin-bottom: 12px;
    }
    .error-state p {
      margin: 0 0 16px 0;
    }
    @media (max-width: 640px) {
      .page-header {
        flex-direction: column;
        gap: 12px;
        align-items: stretch;
      }
      .page-header h1 {
        text-align: center;
      }
      .filters-bar {
        flex-direction: column;
      }
      .filter-select {
        min-width: 100%;
      }
    }
  `]
})
export class CourseListComponent {
  searchTerm = signal('');
  statusFilter = signal('');
  sortColumn = signal('');
  sortDirection = signal<SortDirection>('asc');
  currentPage = signal(1);
  pageSize = 5;
  showDeleteModal = false;
  deleteTargetId: string | null = null;
  deleteMessage = '';
  statuses = COURSE_STATUSES;

  private searchTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(
    public courseService: CourseService,
    private toastService: ToastService,
    private router: Router
  ) {}

  get loading() {
    return this.courseService.loading;
  }

  get error() {
    return this.courseService.error;
  }

  filteredCourses = computed(() => {
    let courses = this.courseService.courses();
    const search = this.searchTerm().toLowerCase().trim();
    const status = this.statusFilter();
    const sortCol = this.sortColumn();
    const sortDir = this.sortDirection();

    if (search) {
      courses = courses.filter(c => c.courseName.toLowerCase().includes(search));
    }
    if (status) {
      courses = courses.filter(c => c.status === status);
    }

    if (sortCol) {
      courses = [...courses].sort((a, b) => {
        let aVal: any = (a as any)[sortCol];
        let bVal: any = (b as any)[sortCol];

        if (sortCol === 'createdDate') {
          aVal = new Date(aVal).getTime();
          bVal = new Date(bVal).getTime();
        } else if (sortCol === 'price' || sortCol === 'duration') {
          aVal = Number(aVal);
          bVal = Number(bVal);
        } else {
          aVal = String(aVal).toLowerCase();
          bVal = String(bVal).toLowerCase();
        }

        if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return courses;
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filteredCourses().length / this.pageSize)));

  paginatedCourses = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredCourses().slice(start, start + this.pageSize);
  });

  pages = computed(() => {
    const total = this.totalPages();
    return Array.from({ length: total }, (_, i) => i + 1);
  });

  onSearchChange(value: string): void {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    this.searchTimeout = setTimeout(() => {
      this.searchTerm.set(value);
      this.currentPage.set(1);
    }, 300);
  }

  onSort(event: SortEvent): void {
    this.sortColumn.set(event.column);
    this.sortDirection.set(event.direction);
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  onView(id: string): void {
    this.router.navigate(['/courses', id]);
  }

  onEdit(id: string): void {
    this.router.navigate(['/courses', id, 'edit']);
  }

  onDeleteTriggered(id: string): void {
    this.deleteTargetId = id;
    const course = this.courseService.getCourseById(id);
    this.deleteMessage = course
      ? `Are you sure you want to delete "${course.courseName}"? This action cannot be undone.`
      : 'Are you sure you want to delete this course?';
    this.showDeleteModal = true;
  }

  onDeleteConfirmed(): void {
    if (this.deleteTargetId) {
      this.courseService.deleteCourse(this.deleteTargetId);
      this.toastService.success('Course deleted successfully');
    }
    this.showDeleteModal = false;
    this.deleteTargetId = null;
  }

  onDeleteCancelled(): void {
    this.showDeleteModal = false;
    this.deleteTargetId = null;
  }

  retry(): void {
    window.location.reload();
  }
}
