import { Pipe, PipeTransform , Injectable} from '@angular/core';

@Pipe({
    name: 'scripttype'
})
@Injectable({
    providedIn: 'root'
})

export class ScriptTypePipe implements PipeTransform {

    transform(value: string | null | undefined): string {
        if (!value) return '';

        switch (value.toUpperCase()) {
            case 'G':
                return 'Groovy';
            case 'Q':
                return 'Query';
            default: 
                return value; 

        }
    }
}
