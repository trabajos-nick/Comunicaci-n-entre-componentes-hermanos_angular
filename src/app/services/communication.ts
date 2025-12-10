import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CommunicationService {
  private selectedButtonSource = new BehaviorSubject<string>('opcion1');
  selectedButton$ = this.selectedButtonSource.asObservable();

  get currentSelection(): string {
    return this.selectedButtonSource.value;
  }

  changeSelection(value: string) {
    this.selectedButtonSource.next(value);
  }
}
