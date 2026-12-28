import { CommonModule } from '@angular/common';
import { Component, AfterViewInit } from '@angular/core';
import Glide from '@glidejs/glide';

@Component({
  selector: 'app-carousel',
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent implements AfterViewInit {

  cvList = [
    { name: 'Maxime Moreau', image: '/cv.png' },
    { name: 'Marie Martin', image: '/cv.png' },
    { name: 'Antoine Michel', image: '/cv.png' },
    { name: 'Moreau Maxime ', image: '/cv.png' },
    { name: 'Martin Marie', image: '/cv.png' },
    { name: 'Michel Antoine', image: '/cv.png' }
  ];

  ngAfterViewInit() {
    new Glide('.glide', {
      type: 'carousel',
      perView: 3,  // Nombre d'éléments affichés
      gap: 20,
      focusAt: 'center',
      autoplay: 3000,
      hoverpause: true,
      breakpoints: {
        1024: { perView: 2 },
        768: { perView: 1 }
      }
    }).mount();
  }
}
