import { Component, signal } from '@angular/core';
import { ImageGallery } from './image-gallery';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ImageGallery],
  template: `<image-gallery [links]="imageLinks"></image-gallery>`,
})
export class AppComponent {
  imageLinks = ['https://tinyurl.com/im-gal-1st', 'https://tinyurl.com/im-gal-2nd'];
}
