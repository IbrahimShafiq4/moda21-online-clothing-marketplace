import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { CurrentWeekProductsComponent } from './components/current-week-products/current-week-products.component';
import { XivCollectionsComponent } from './components/xiv-collections/xiv-collections.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    CurrentWeekProductsComponent,
    XivCollectionsComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
