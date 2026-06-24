import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { Course } from '../../models/course.model';

export type SortDirection = 'asc' | 'desc';

export interface SortEvent {
  column: string;
  direction: SortDirection;
}

@Component({
  selector: 'app-course-table',
  standalone: true,
  imports: [DatePipe, CurrencyPipe],
  template: `
    <div class="table-container">
      <table class="course-table">
        <thead>
          <tr>
            <th>
              <div class="th-content" (click)="onSort('courseName')">
                Course Name
                @if (sortColumn === 'courseName') {
                  <span class="sort-icon">{{ sortDirection === 'asc' ? '▲' : '▼' }}</span>
                }
              </div>
            </th>
            <th>
              <div class="th-content" (click)="onSort('instructorName')">
                Instructor
                @if (sortColumn === 'instructorName') {
                  <span class="sort-icon">{{ sortDirection === 'asc' ? '▲' : '▼' }}</span>
                }
              </div>
            </th>
            <th>
              <div class="th-content" (click)="onSort('category')">
                Category
                @if (sortColumn === 'category') {
                  <span class="sort-icon">{{ sortDirection === 'asc' ? '▲' : '▼' }}</span>
                }
              </div>
            </th>
            <th>
              <div class="th-content" (click)="onSort('duration')">
                Duration (h)
                @if (sortColumn === 'duration') {
                  <span class="sort-icon">{{ sortDirection === 'asc' ? '▲' : '▼' }}</span>
                }
              </div>
            </th>
            <th>
              <div class="th-content" (click)="onSort('price')">
                Price
                @if (sortColumn === 'price') {
                  <span class="sort-icon">{{ sortDirection === 'asc' ? '▲' : '▼' }}</span>
                }
              </div>
            </th>
            <th>
              <div class="th-content" (click)="onSort('status')">
                Status
                @if (sortColumn === 'status') {
                  <span class="sort-icon">{{ sortDirection === 'asc' ? '▲' : '▼' }}</span>
                }
              </div>
            </th>
            <th>
              <div class="th-content" (click)="onSort('createdDate')">
                Created
                @if (sortColumn === 'createdDate') {
                  <span class="sort-icon">{{ sortDirection === 'asc' ? '▲' : '▼' }}</span>
                }
              </div>
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (course of courses; track course.id) {
            <tr>
              <td class="course-name-cell">{{ course.courseName }}</td>
              <td>{{ course.instructorName }}</td>
              <td><span class="badge badge-category">{{ course.category }}</span></td>
              <td>{{ course.duration }}h</td>
              <td>{{ course.price | currency:'USD':'symbol':'1.0-0' }}</td>
              <td>
                <span class="badge badge-{{ course.status.toLowerCase() }}">
                  {{ course.status }}
                </span>
              </td>
              <td>{{ course.createdDate | date:'mediumDate' }}</td>
              <td class="actions-cell">
                <button class="btn btn-sm btn-outline" (click)="onView(course.id)" title="View Details">
                  👁️
                </button>
                <button class="btn btn-sm btn-outline" (click)="onEdit(course.id)" title="Edit Course">
                  ✏️
                </button>
                <button class="btn btn-sm btn-outline-danger" (click)="onDelete(course.id)" title="Delete Course">
                  🗑️
                </button>
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="8" class="empty-state">
                <div class="empty-content">
                  <span class="empty-icon">📚</span>
                  <p>No courses found</p>
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .table-container {
      overflow-x: auto;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }
    .course-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }
    th {
      background: #f8fafc;
      padding: 12px 16px;
      text-align: left;
      font-weight: 600;
      color: #475569;
      border-bottom: 2px solid #e5e7eb;
      white-space: nowrap;
    }
    .th-content {
      display: flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      user-select: none;
    }
    .th-content:hover {
      color: #1a1a2e;
    }
    .sort-icon {
      font-size: 10px;
    }
    td {
      padding: 12px 16px;
      border-bottom: 1px solid #e5e7eb;
      color: #334155;
    }
    tr:last-child td {
      border-bottom: none;
    }
    tr:hover td {
      background: #f8fafc;
    }
    .course-name-cell {
      font-weight: 500;
      color: #1a1a2e;
    }
    .badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 12px;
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
    .actions-cell {
      display: flex;
      gap: 6px;
    }
    .btn {
      cursor: pointer;
      border: 1px solid transparent;
      border-radius: 6px;
      font-size: 14px;
      transition: all 0.2s;
    }
    .btn-sm {
      padding: 4px 8px;
    }
    .btn-outline {
      background: white;
      border-color: #e5e7eb;
      color: #475569;
    }
    .btn-outline:hover {
      border-color: #3b82f6;
      background: #eff6ff;
    }
    .btn-outline-danger:hover {
      border-color: #ef4444;
      background: #fef2f2;
    }
    .empty-state {
      text-align: center;
      padding: 48px 16px;
    }
    .empty-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .empty-icon {
      font-size: 48px;
    }
    .empty-content p {
      margin: 0;
      color: #94a3b8;
      font-size: 16px;
    }
    @media (max-width: 768px) {
      th, td {
        padding: 8px 10px;
        font-size: 13px;
      }
    }
  `]
})
export class CourseTableComponent {
  @Input() courses: Course[] = [];
  @Input() sortColumn = '';
  @Input() sortDirection: SortDirection = 'asc';
  @Output() view = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();
  @Output() sort = new EventEmitter<SortEvent>();

  onView(id: string): void {
    this.view.emit(id);
  }

  onEdit(id: string): void {
    this.edit.emit(id);
  }

  onDelete(id: string): void {
    this.delete.emit(id);
  }

  onSort(column: string): void {
    const direction = this.sortColumn === column && this.sortDirection === 'asc' ? 'desc' : 'asc';
    this.sort.emit({ column, direction });
  }
}
