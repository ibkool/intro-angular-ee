import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'kebabToTitle',
  standalone: true,
})
export class KebabToTitlePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';

    return value
      .split('-') // split by dashes
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize
      .join(' '); // join with spaces
  }
}
