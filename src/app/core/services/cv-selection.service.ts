import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CVModel } from '../../views/administrator/modelscv/cv-card/cv_data';

@Injectable({
  providedIn: 'root',
})
export class CvSelectionService {
  private selectedCVSubject = new BehaviorSubject<CVModel | null>(null);
  public selectedCV$: Observable<CVModel | null> =
    this.selectedCVSubject.asObservable();

  selectCV(cv: CVModel) {
    this.selectedCVSubject.next(cv);
  }

  getSelectedCV(): CVModel | null {
    return this.selectedCVSubject.value;
  }

  clearSelection() {
    this.selectedCVSubject.next(null);
  }
}
