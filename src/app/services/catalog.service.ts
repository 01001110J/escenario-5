import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';
import { LearningRecord } from '../models/learning-record.model';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);

  private readonly catalogRequest$: Observable<LearningRecord[]> = this.http
    .get<LearningRecord[]>('/data/catalog-services.json')
    .pipe(
      catchError(() => of([])),
      shareReplay(1)
    );

  getCatalog(): Observable<LearningRecord[]> {
    return this.catalogRequest$;
  }
}
