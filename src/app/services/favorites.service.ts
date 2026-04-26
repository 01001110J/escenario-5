import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LearningRecord } from '../models/learning-record.model';

const FAVORITES_KEY = 'escenario5.favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly favoritesSubject = new BehaviorSubject<LearningRecord[]>(this.readFavorites());
  readonly favorites$ = this.favoritesSubject.asObservable();

  getFavoritesSnapshot(): LearningRecord[] {
    return this.favoritesSubject.value;
  }

  isFavorite(id: string): boolean {
    return this.favoritesSubject.value.some((record) => record.id === id);
  }

  toggleFavorite(record: LearningRecord): void {
    if (this.isFavorite(record.id)) {
      this.removeFavorite(record.id);
      return;
    }

    const next = [...this.favoritesSubject.value, record];
    this.persist(next);
  }

  removeFavorite(id: string): void {
    const next = this.favoritesSubject.value.filter((record) => record.id !== id);
    this.persist(next);
  }

  private readFavorites(): LearningRecord[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (!raw) {
        return [];
      }

      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as LearningRecord[]) : [];
    } catch {
      return [];
    }
  }

  private persist(next: LearningRecord[]): void {
    this.favoritesSubject.next(next);

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    }
  }
}
