import { Routes } from '@angular/router';
import { ContactPageComponent } from './contact-page/contact-page.component';
import { DetailsPageComponent } from './details-page/details-page.component';
import { FavoritesPageComponent } from './favorites-page/favorites-page.component';
import { HomePageComponent } from './home-page/home-page.component';
import { SavedFavoritesPageComponent } from './saved-favorites-page/saved-favorites-page.component';
import { ServicesPageComponent } from './services-page/services-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent
  },
  {
    path: 'service',
    component: ServicesPageComponent
  },
  {
    path: 'favorites',
    component: SavedFavoritesPageComponent
  },
  {
    path: 'catalog-preview',
    component: FavoritesPageComponent
  },
  {
    path: 'contact',
    component: ContactPageComponent
  },
  {
    path: 'details/:id',
    component: DetailsPageComponent
  },
  {
    path: 'saved-favorites',
    redirectTo: 'favorites'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
