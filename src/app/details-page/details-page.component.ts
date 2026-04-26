import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import { LearningRecord } from '../models/learning-record.model';
import { CatalogService } from '../services/catalog.service';
import { FavoritesService } from '../services/favorites.service';
import { RecordsService } from '../services/records.service';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

@Component({
  selector: 'app-details-page',
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './details-page.component.html',
  styleUrl: './details-page.component.css'
})
export class DetailsPageComponent implements OnInit {
  protected record: LearningRecord | null = null;
  protected related: LearningRecord[] = [];
  protected isSaved = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly recordsService: RecordsService,
    private readonly catalogService: CatalogService,
    private readonly favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (!id) {
        this.record = null;
        return;
      }

      combineLatest([
        this.recordsService.getRecords(),
        this.catalogService.getCatalog()
      ]).subscribe(([records, catalog]) => {
        const merged = [...records, ...catalog];
        const map = new Map<string, LearningRecord>();
        merged.forEach((item) => map.set(item.id, item));
        const allRecords = Array.from(map.values());

        this.record = allRecords.find((item) => item.id === id)
          ?? this.favoritesService.getFavoritesSnapshot().find((item) => item.id === id)
          ?? null;

        this.related = allRecords.filter((item) => item.id !== id).slice(0, 3);
        this.isSaved = this.record ? this.favoritesService.isFavorite(this.record.id) : false;
      });
    });

    this.favoritesService.favorites$.subscribe(() => {
      if (this.record) {
        this.isSaved = this.favoritesService.isFavorite(this.record.id);
      }
    });
  }

  toggleFavorite(): void {
    if (!this.record) {
      return;
    }

    this.favoritesService.toggleFavorite(this.record);
    this.isSaved = this.favoritesService.isFavorite(this.record.id);
  }
}
