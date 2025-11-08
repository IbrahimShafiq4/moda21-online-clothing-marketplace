import { Component } from '@angular/core';
import { HeaderComponent } from '../../../../../shared/header/header.component';
import {
  CardComponent,
  ICardComponent,
} from '../../../../../shared/card/card.component';
import { CommonModule } from '@angular/common';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  stagger,
} from '@angular/animations';

@Component({
  selector: 'app-xiv-collections',
  standalone: true,
  imports: [HeaderComponent, CardComponent, CommonModule],
  templateUrl: './xiv-collections.component.html',
  styleUrl: './xiv-collections.component.scss',
  animations: [
    trigger('cardAnimation', [
      transition('* => *', [
        query(
          ':enter',
          [
            style({ opacity: 0, transform: 'translateY(20px)' }),
            stagger(100, [
              animate(
                '300ms ease-out',
                style({ opacity: 1, transform: 'translateY(0)' })
              ),
            ]),
          ],
          { optional: true }
        ),
      ]),
    ]),
  ],
})
export class XivCollectionsComponent {
  showAll = false;
  initialDisplayCount = 3;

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

  get displayedCards(): ICardComponent[] {
    return this.showAll
      ? this.cards
      : this.cards.slice(0, this.initialDisplayCount);
  }

  get showMoreButtonVisible(): boolean {
    return !this.showAll && this.cards.length > this.initialDisplayCount;
  }

  get showLessButtonVisible(): boolean {
    return this.showAll && this.cards.length > this.initialDisplayCount;
  }

  toggleShowAll(): void {
    this.showAll = !this.showAll;
  }
}
