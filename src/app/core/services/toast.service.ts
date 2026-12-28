// toast.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  public toasts$ = this.toastsSubject.asObservable();

  constructor() {
    console.log('ToastService initialisé'); // DEBUG
  }

  private generateId(): string {
    return `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private show(toast: Omit<Toast, 'id'>): void {
    const id = this.generateId();
    const newToast: Toast = { ...toast, id };

    const currentToasts = this.toastsSubject.value;
    const updatedToasts = [...currentToasts, newToast];

    console.log('Affichage du toast:', newToast); // DEBUG
    console.log('Liste complète des toasts:', updatedToasts); // DEBUG

    this.toastsSubject.next(updatedToasts);

    const duration = toast.duration ?? 5000;
    if (duration > 0) {
      setTimeout(() => {
        console.log('Auto-suppression du toast:', id); // DEBUG
        this.remove(id);
      }, duration);
    }
  }

  success(message: string, title?: string, duration?: number): void {
    console.log('Toast success appelé:', message); // DEBUG
    this.show({ type: 'success', message, title, duration });
  }

  error(message: string, title?: string, duration?: number): void {
    console.log('Toast error appelé:', message); // DEBUG
    this.show({ type: 'error', message, title, duration });
  }

  warning(message: string, title?: string, duration?: number): void {
    console.log('Toast warning appelé:', message); // DEBUG
    this.show({ type: 'warning', message, title, duration });
  }

  info(message: string, title?: string, duration?: number): void {
    console.log('Toast info appelé:', message); // DEBUG
    this.show({ type: 'info', message, title, duration });
  }

  remove(id: string): void {
    const currentToasts = this.toastsSubject.value;
    const updatedToasts = currentToasts.filter((toast) => toast.id !== id);
    console.log('Suppression du toast:', id); // DEBUG
    this.toastsSubject.next(updatedToasts);
  }

  clear(): void {
    console.log('Suppression de tous les toasts'); // DEBUG
    this.toastsSubject.next([]);
  }
}
