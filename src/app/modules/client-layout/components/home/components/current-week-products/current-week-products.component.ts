import { Component } from '@angular/core';
import { HeaderComponent } from '../../../../../shared/header/header.component';
import {
  CardComponent,
  ICardComponent,
} from '../../../../../shared/card/card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-current-week-products',
  standalone: true,
  imports: [HeaderComponent, CardComponent, CommonModule],
  templateUrl: './current-week-products.component.html',
  styleUrl: './current-week-products.component.scss',
})
export class CurrentWeekProductsComponent {
  currentSlide = 0;
  visibleSlides = 4;

  cards: ICardComponent[] = [
    {
      img: '/assets/images/week/img (1).png',
      title: 'V-Neck T-Shirt',
      price: 99,
      description: 'Embroidered Seersucker Shirt',
    },
    {
      img: '/assets/images/week/img (2).png',
      title: 'Casual Polo',
      price: 89,
      description: 'Soft Cotton Polo Shirt',
    },
    {
      img: '/assets/images/week/img (3).png',
      title: 'Denim Jacket',
      price: 149,
      description: 'Classic Blue Denim Jacket',
    },
    {
      img: '/assets/images/week/img (1).png',
      title: 'V-Neck T-Shirt',
      price: 99,
      description: 'Embroidered Seersucker Shirt',
    },
    {
      img: '/assets/images/week/img (2).png',
      title: 'Casual Polo',
      price: 89,
      description: 'Soft Cotton Polo Shirt',
    },
    {
      img: '/assets/images/week/img (3).png',
      title: 'Denim Jacket',
      price: 149,
      description: 'Classic Blue Denim Jacket',
    },
  ];

  get maxSlides(): number {
    return Math.max(0, this.cards.length - this.visibleSlides);
  }

  get slideWidth(): number {
    return 100 / this.visibleSlides;
  }

  nextSlide() {
    if (this.currentSlide < this.maxSlides) {
      this.currentSlide++;
    } else {
      this.currentSlide = 0;
    }
  }

  prevSlide() {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    } else {
      this.currentSlide = this.maxSlides;
    }
  }

  goToSlide(index: number) {
    if (index <= this.maxSlides) {
      this.currentSlide = index;
    }
  }
}
