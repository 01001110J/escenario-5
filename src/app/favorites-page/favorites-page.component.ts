import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LearningRecord } from '../models/learning-record.model';
import { FavoritesService } from '../services/favorites.service';
import { RecordsService } from '../services/records.service';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

@Component({
  selector: 'app-favorites-page',
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './favorites-page.component.html',
  styleUrl: './favorites-page.component.css'
})
export class FavoritesPageComponent implements OnInit {
  protected records: LearningRecord[] = [];
  protected savedIds = new Set<string>();
  protected loading = true;

  constructor(
    private readonly recordsService: RecordsService,
    private readonly favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.recordsService.getRecords().subscribe((records) => {
      this.records = records;
      this.loading = false;
    });

    this.favoritesService.favorites$.subscribe((favorites) => {
      this.savedIds = new Set(favorites.map((record) => record.id));
    });
  }

  toggleFavorite(event: Event, record: LearningRecord): void {
    event.stopPropagation();
    event.preventDefault();
    this.favoritesService.toggleFavorite(record);
  }

  isFavorite(recordId: string): boolean {
    return this.savedIds.has(recordId);
  }
}
