import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastSubject = new Subject<ToastMessage>();
  toasts$ = this.toastSubject.asObservable();

  show(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info'): void {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
    this.toastSubject.next({ id, message, type });

    setTimeout(() => {
      this.dismiss(id);
    }, 4000);
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  warning(message: string): void {
    this.show(message, 'warning');
  }

  private dismissSubject = new Subject<string>();
  dismiss$ = this.dismissSubject.asObservable();

  dismiss(id: string): void {
    this.dismissSubject.next(id);
  }
}
