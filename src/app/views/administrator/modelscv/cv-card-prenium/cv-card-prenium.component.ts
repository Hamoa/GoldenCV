import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
export interface CVModel {
  id: string;
  name: string;
  title: string;
  style: 'classic' | 'modern';
  columns: 1 | 2;
  hasPhoto: boolean;
  color: string;
  photoUrl?: string;
}
@Component({
  selector: 'app-cv-card-prenium',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv-card-prenium.component.html',
  styleUrl: './cv-card-prenium.component.css',
})
export class CvCardPreniumComponent {
  @Input() cv!: CVModel;
  @Input() selectedColor: string = '';
  @Output() preview = new EventEmitter<CVModel>();
  @Output() use = new EventEmitter<CVModel>();

  isHovered = false;

  getCardColor(): string {
    return this.selectedColor || this.cv.color;
  }

  onPreview() {
    this.preview.emit(this.cv);
  }

  onUse() {
    this.use.emit(this.cv);
  }
}
