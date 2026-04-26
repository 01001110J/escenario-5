import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { LearningRecord } from '../models/learning-record.model';

@Injectable({ providedIn: 'root' })
export class RecordsService {
  private readonly http = inject(HttpClient);

  private readonly recordsRequest$: Observable<LearningRecord[]> = this.http
    .get<LearningRecord[]>('/data/learning-records.json')
    .pipe(shareReplay(1));

  getRecords(): Observable<LearningRecord[]> {
    return this.recordsRequest$;
  }
}
