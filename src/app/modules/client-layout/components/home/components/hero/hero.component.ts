import { Component, ElementRef, ViewChild } from '@angular/core';
import { HeaderComponent } from '../../../../../shared/header/header.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [HeaderComponent, CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  currentSlide = 0;
  visibleSlides = 2;
  isFocused = false;

  images = [
    './../../../../../../../assets/images/hero/image-1.png',
    './../../../../../../../assets/images/hero/image-2.png',
    './../../../../../../../assets/images/hero/image-1.png',
    './../../../../../../../assets/images/hero/image-2.png',
  ];

  get maxSlides(): number {
    return Math.max(0, this.images.length - this.visibleSlides);
  }

  @ViewChild('searchContainer') searchContainer!: ElementRef<HTMLDivElement>;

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

  onContainerClick() {
    this.searchContainer.nativeElement.querySelector('input')?.focus();
  }
}
