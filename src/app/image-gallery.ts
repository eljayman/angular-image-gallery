import { Component, Input } from '@angular/core';

@Component({
  selector: 'image-gallery',
  standalone: true,
  template: `<div>
    @for (link of links; track link) {
      <div class="image">
        <img [src]="link" />
        <button class="remove" (click)="removeImage(link)">X</button>
      </div>
    }
  </div>`,
})
export class ImageGallery {
  @Input() links: string[] = [];
  removeImage(link: string) {
    this.links = this.links.filter((l) => l !== link);
  }
}
