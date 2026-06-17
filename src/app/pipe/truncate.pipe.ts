import { Pipe, PipeTransform , Injectable} from '@angular/core';
@Pipe({
    name: 'truncate'
})
@Injectable({
    providedIn: 'root'
})

export class Truncatepipe implements PipeTransform {
    transform(value: string, limit=20): string {
        if (!value) return '';
        return value.length > limit ? 
        value.substring(0,limit) + '...' : value;
    }
}
