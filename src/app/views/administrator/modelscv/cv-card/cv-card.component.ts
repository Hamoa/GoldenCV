import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CVModel } from './cv_data';
interface Experience {
  poste: string;
  entreprise: string;
  periode: string;
  description: string;
}

interface Education {
  diplome: string;
  etablissement: string;
  annee: string;
}

export interface CVData {
  nom: string;
  poste: string;
  email: string;
  telephone: string;
  adresse: string;
  profil: string;
  experiences: Experience[];
  education: Education[];
  loisirs: string[];
}

export interface CVTemplate {
  id: number;
  name: string;
  color: string;
  design: 'classic' | 'modern';
  columns: 1 | 2;
  withPhoto: boolean;
}
@Component({
  selector: 'app-cv-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cv-card.component.html',
  styleUrls: ['./cv-card.component.css'],
})
export class CvCardComponent implements OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    //throw new Error('Method not implemented.');
  }
  @Input() cv!: CVModel;
  @Input() selectedColor: string = '';
  @Input() routeName: string = '';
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
