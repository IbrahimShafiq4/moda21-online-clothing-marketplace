import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';

export interface ICardComponent {
  img: string;
  title: string;
  price: number;
  discount?: number;
  description?: string;
  routingLink?: string;
}

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  card = input<ICardComponent>();
}
