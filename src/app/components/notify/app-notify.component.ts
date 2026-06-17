import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { MaterialModule } from 'src/app/material.module';
import { CommonModule } from '@angular/common';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastData {
  type: ToastType;
  message: string;
  title?: string;
  actionText?: string; // e.g. "Dismiss" or "Retry"
  showClose?: boolean;
}

@Component({
  selector: 'app-notify',
  imports: [
    MaterialModule,
    CommonModule,
  ],
  template: `
    <div class="toast" [class]="data.type">
      <mat-icon class="icon" aria-hidden="true">{{ icon }}</mat-icon>

      <div class="content">
        <div class="title" *ngIf="data.title">{{ data.title }}</div>
        <div class="message">{{ data.message }}</div>
      </div>

      <span class="spacer"></span>

      <button
        mat-button
        *ngIf="data.actionText"
        (click)="snackBarRef.dismissWithAction()"
      >
        {{ data.actionText }}
      </button>

      <button
        mat-icon-button
        *ngIf="data.showClose !== false"
        (click)="snackBarRef.dismiss()"
        aria-label="Close"
      >
        <mat-icon>close</mat-icon>
      </button>
    </div>
  `,
  styles: [`
    .toast { display:flex; align-items:center; gap:12px; width:100%; }
    .icon { opacity: 0.95; }
    .content { display:flex; flex-direction:column; }
    .title { font-weight: 600; line-height: 1.2; }
    .message { opacity: 0.95; }

    /* Type classes (use CSS vars if you want theme-friendly) */
    .success .icon { }
    .error .icon { }
    .info .icon { }
    .warning .icon { }

    .spacer { flex: 1; }
  `],
})
export class AppNotifyComponent {
  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: ToastData,
    public snackBarRef: MatSnackBarRef<AppNotifyComponent>
  ) {}

  get icon(): string {
    switch (this.data.type) {
      case 'success': return 'check_circle';
      case 'error': return 'error';
      case 'warning': return 'warning';
      default: return 'info';
    }
  }
}