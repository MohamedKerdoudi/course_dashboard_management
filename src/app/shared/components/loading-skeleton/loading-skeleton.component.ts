import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  template: `
    <div class="skeleton-container">
      @if (type === 'table') {
        <div class="skeleton-table">
          <div class="skeleton-header">
            @for (col of [1,2,3,4,5]; track col) {
              <div class="skeleton-cell skeleton-header-cell"></div>
            }
          </div>
          @for (row of [1,2,3,4]; track row) {
            <div class="skeleton-row">
              @for (col of [1,2,3,4,5]; track col) {
                <div class="skeleton-cell" [style.width]="getRandomWidth()"></div>
              }
            </div>
          }
        </div>
      } @else if (type === 'card') {
        <div class="skeleton-cards">
          @for (card of [1,2,3]; track card) {
            <div class="skeleton-card">
              <div class="skeleton-title"></div>
              <div class="skeleton-text"></div>
              <div class="skeleton-text short"></div>
            </div>
          }
        </div>
      } @else {
        <div class="skeleton-form">
          @for (field of [1,2,3,4]; track field) {
            <div class="skeleton-field">
              <div class="skeleton-label"></div>
              <div class="skeleton-input"></div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .skeleton-container {
      padding: 16px 0;
    }
    .skeleton-table {
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid #e5e7eb;
    }
    .skeleton-header {
      display: flex;
      background: #f3f4f6;
      padding: 12px 16px;
      gap: 16px;
    }
    .skeleton-row {
      display: flex;
      padding: 12px 16px;
      gap: 16px;
      border-top: 1px solid #e5e7eb;
    }
    .skeleton-cell {
      flex: 1;
      height: 16px;
      background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 4px;
    }
    .skeleton-header-cell {
      height: 14px;
      background: #d1d5db;
    }
    .skeleton-cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 16px;
    }
    .skeleton-card {
      padding: 20px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
    }
    .skeleton-title {
      height: 20px;
      width: 60%;
      background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 4px;
      margin-bottom: 12px;
    }
    .skeleton-text {
      height: 14px;
      width: 80%;
      background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 4px;
      margin-bottom: 8px;
    }
    .skeleton-text.short {
      width: 40%;
    }
    .skeleton-form {
      max-width: 600px;
    }
    .skeleton-field {
      margin-bottom: 20px;
    }
    .skeleton-label {
      height: 14px;
      width: 30%;
      background: #d1d5db;
      border-radius: 4px;
      margin-bottom: 6px;
    }
    .skeleton-input {
      height: 40px;
      background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 6px;
    }
    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `]
})
export class LoadingSkeletonComponent {
  @Input() type: 'table' | 'card' | 'form' = 'table';

  getRandomWidth(): string {
    const widths = ['70%', '85%', '60%', '75%', '90%', '50%', '80%'];
    return widths[Math.floor(Math.random() * widths.length)];
  }
}
