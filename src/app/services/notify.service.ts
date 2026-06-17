import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppNotifyComponent, ToastData } from 'src/app/components/notify/app-notify.component';

export interface NotifyOptions {
  durationMs?: number;
  actionText?: string;
  showClose?: boolean;
}

@Injectable({ providedIn: 'root' })
export class NotifyService {
  constructor(private snackBar: MatSnackBar) {}

  success(message: string, opts: NotifyOptions = {}) {
    return this.open(
      { type: 'success', title: 'Success', message, ...this.mapOpts(opts) },
      opts.durationMs ?? 3000
    );
  }

  info(message: string, opts: NotifyOptions = {}) {
    return this.open(
      { type: 'info', title: 'Info', message, ...this.mapOpts(opts) },
      opts.durationMs ?? 3000
    );
  }

  warning(message: string, opts: NotifyOptions = {}) {
    return this.open(
      { type: 'warning', title: 'Warning', message, ...this.mapOpts(opts) },
      opts.durationMs ?? 4000
    );
  }

  error(message: string, err?: unknown, opts: NotifyOptions = {}) {
    const detail = this.stringifyError(err);
    const finalMessage = detail ? `${message} - ${detail}` : message;

    return this.open(
      { type: 'error', title: 'Error', message: finalMessage, ...this.mapOpts(opts) },
      opts.durationMs ?? 6000
    );
  }

  // If you want a "Retry" flow:
  errorWithRetry(message: string, opts: NotifyOptions = {}) {
    return this.open(
      { type: 'error', title: 'Error', message, actionText: opts.actionText ?? 'Retry', showClose: opts.showClose },
      opts.durationMs ?? 8000
    );
  }

  private open(data: ToastData, duration: number) {
    return this.snackBar.openFromComponent(AppNotifyComponent, {
      data,
      duration,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: [`toast-${data.type}`], // hook for global styling
    });
  }

  private mapOpts(opts: NotifyOptions) {
    return {
      actionText: opts.actionText,
      showClose: opts.showClose,
    };
  }

  private stringifyError(err: unknown): string | null {
    if (!err) return null;

    // HttpErrorResponse or common error shapes:
    const anyErr = err as any;
    const msg =
      anyErr?.error?.message ??
      anyErr?.message ??
      anyErr?.statusText ??
      null;

    if (typeof msg === 'string' && msg.trim()) return msg.trim();

    try {
      return JSON.stringify(err);
    } catch {
      return String(err);
    }
  }
}