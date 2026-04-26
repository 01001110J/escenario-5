import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LearningRecord } from '../models/learning-record.model';
import { CatalogService } from '../services/catalog.service';
import { FavoritesService } from '../services/favorites.service';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

@Component({
  selector: 'app-services-page',
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './services-page.component.html',
  styleUrl: './services-page.component.css'
})
export class ServicesPageComponent implements OnInit {
  protected records: LearningRecord[] = [];
  protected filteredRecords: LearningRecord[] = [];
  protected categories: string[] = [];
  protected activeCategory = 'Todos';
  protected savedIds = new Set<string>();
  protected loading = true;

  constructor(
    private readonly catalogService: CatalogService,
    private readonly favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.catalogService.getCatalog().subscribe((records) => {
      this.records = records;
      this.categories = ['Todos', ...Array.from(new Set(records.map((record) => record.category)))];
      this.applyFilter('Todos');
      this.loading = false;
    });

    this.favoritesService.favorites$.subscribe((favorites) => {
      this.savedIds = new Set(favorites.map((record) => record.id));
    });
  }

  applyFilter(category: string): void {
    this.activeCategory = category;
    this.filteredRecords = category === 'Todos'
      ? [...this.records]
      : this.records.filter((record) => record.category === category);
  }

  toggleFavorite(event: Event, record: LearningRecord): void {
    event.preventDefault();
    event.stopPropagation();
    this.favoritesService.toggleFavorite(record);
  }

  isFavorite(recordId: string): boolean {
    return this.savedIds.has(recordId);
  }
}
