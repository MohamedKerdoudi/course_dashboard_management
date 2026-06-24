import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToastService, ToastMessage } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="toast-container">
      @for (toast of toasts; track toast.id) {
        <div class="toast toast-{{ toast.type }}" [class.toast-exit]="dismissingIds.has(toast.id)">
          <span class="toast-message">{{ toast.message }}</span>
          <button class="toast-close" (click)="dismiss(toast.id)">&times;</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 2000;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .toast {
      padding: 12px 20px;
      border-radius: 6px;
      color: white;
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 280px;
      max-width: 400px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: toast-in 0.3s ease-out;
    }
    .toast-exit {
      animation: toast-out 0.3s ease-in forwards;
    }
    .toast-success { background: #10b981; }
    .toast-error { background: #ef4444; }
    .toast-info { background: #3b82f6; }
    .toast-warning { background: #f59e0b; }
    .toast-message { flex: 1; font-size: 14px; }
    .toast-close {
      background: none;
      border: none;
      color: white;
      font-size: 20px;
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }
    @keyframes toast-in {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes toast-out {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `]
})
export class ToastComponent implements OnInit, OnDestroy {
  toasts: ToastMessage[] = [];
  dismissingIds = new Set<string>();
  private subscriptions: Subscription[] = [];

  constructor(private toastService: ToastService) {}

  ngOnInit(): void {
    this.subscriptions.push(
      this.toastService.toasts$.subscribe(toast => {
        this.toasts = [...this.toasts, toast];
      })
    );
    this.subscriptions.push(
      this.toastService.dismiss$.subscribe(id => {
        this.dismissingIds = new Set([...this.dismissingIds, id]);
        setTimeout(() => {
          this.toasts = this.toasts.filter(t => t.id !== id);
          const newSet = new Set(this.dismissingIds);
          newSet.delete(id);
          this.dismissingIds = newSet;
        }, 300);
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  dismiss(id: string): void {
    this.toastService.dismiss(id);
  }
}
