import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { finalize, take, timeout } from 'rxjs';
import { LearningRecord } from '../models/learning-record.model';
import { CatalogService } from '../services/catalog.service';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent implements OnInit {
  protected featuredServices: LearningRecord[] = [];
  protected isFeaturedLoading = true;
  protected isVideoModalOpen = false;
  protected videoUrl: SafeResourceUrl;

  constructor(
    private readonly catalogService: CatalogService,
    private readonly sanitizer: DomSanitizer
  ) {
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://www.youtube.com/embed/e5pnxcm1HzQ?autoplay=1');
  }

  ngOnInit(): void {
    this.catalogService.getCatalog()
      .pipe(
        take(1),
        timeout(4000),
        finalize(() => {
          this.isFeaturedLoading = false;
        })
      )
      .subscribe({
        next: (records) => {
          this.featuredServices = records.slice(0, 3);
        },
        error: () => {
          this.featuredServices = [];
        }
      });
  }

  openVideoModal(): void {
    this.isVideoModalOpen = true;
  }

  closeVideoModal(): void {
    this.isVideoModalOpen = false;
  }
}
