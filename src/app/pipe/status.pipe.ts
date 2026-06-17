import { Pipe, PipeTransform , Injectable} from '@angular/core';

@Pipe({
  name: 'status'
})
@Injectable({
  providedIn: 'root'
})
export class StatusPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) return '';

    switch (value.toUpperCase()) {
      case 'A':
        return 'Active';
      case 'I':
        return 'Inactive';
      default:
        return value; // fallback
    }
  }
}
