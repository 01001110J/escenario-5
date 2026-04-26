import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LearningRecord } from '../models/learning-record.model';
import { FavoritesService } from '../services/favorites.service';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

@Component({
  selector: 'app-saved-favorites-page',
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './saved-favorites-page.component.html',
  styleUrl: './saved-favorites-page.component.css'
})
export class SavedFavoritesPageComponent implements OnInit {
  protected favorites: LearningRecord[] = [];

  constructor(private readonly favoritesService: FavoritesService) {}

  ngOnInit(): void {
    this.favoritesService.favorites$.subscribe((favorites) => {
      this.favorites = favorites;
    });
  }

  removeFavorite(event: Event, id: string): void {
    event.stopPropagation();
    event.preventDefault();
    this.favoritesService.removeFavorite(id);
  }
}
