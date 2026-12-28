import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';

interface CVTemplate {
  id: number;
  name: string;
  image: string;
  category: string;
}

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css',
})
export class SliderComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('trackElement') trackElement!: ElementRef<HTMLDivElement>;

  @Input() cvTemplates: CVTemplate[] = [];
  @Input() title: string = 'Choisissez votre CV parfait';
  @Input() subtitle: string = 'Des modèles professionnels pour vous démarquer';
  @Input() showArrows: boolean = true;
  @Input() showIndicators: boolean = true;
  @Input() itemsPerView: number = 3;
  @Input() autoPlay: boolean = false;
  @Input() autoPlayInterval: number = 3000; // 3 secondes
  @Input() pauseOnHover: boolean = true;

  @Output() cvSelected = new EventEmitter<CVTemplate>();
  @Output() cvDownload = new EventEmitter<{ cv: CVTemplate; format: string }>();
  @Output() cvUseTemplate = new EventEmitter<CVTemplate>();

  isAtStart: boolean = true;
  isAtEnd: boolean = false;
  currentPage: number = 0;
  selectedCV: CVTemplate | null = null;
  isAutoPlaying: boolean = false;

  private autoPlayIntervalId: any;
  private isPaused: boolean = false;

  ngOnInit(): void {
    if (this.autoPlay) {
      this.startAutoPlay();
    }
  }

  ngAfterViewInit(): void {
    this.updateScrollPosition();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  startAutoPlay(): void {
    this.isAutoPlaying = true;
    this.autoPlayIntervalId = setInterval(() => {
      if (!this.isPaused) {
        this.autoScrollNext();
      }
    }, this.autoPlayInterval);
  }

  stopAutoPlay(): void {
    this.isAutoPlaying = false;
    if (this.autoPlayIntervalId) {
      clearInterval(this.autoPlayIntervalId);
    }
  }

  toggleAutoPlay(): void {
    if (this.isAutoPlaying) {
      this.stopAutoPlay();
    } else {
      this.startAutoPlay();
    }
  }

  pauseAutoPlay(): void {
    if (this.pauseOnHover) {
      this.isPaused = true;
    }
  }

  resumeAutoPlay(): void {
    if (this.pauseOnHover) {
      this.isPaused = false;
    }
  }

  autoScrollNext(): void {
    if (this.isAtEnd) {
      // Retour au début
      if (this.trackElement) {
        this.trackElement.nativeElement.scrollLeft = 0;
      }
    } else {
      this.scrollRight();
    }
  }

  scrollLeft(): void {
    if (this.trackElement) {
      this.trackElement.nativeElement.scrollBy({
        left: -380,
        behavior: 'smooth',
      });
    }
  }

  scrollRight(): void {
    if (this.trackElement) {
      this.trackElement.nativeElement.scrollBy({
        left: 380,
        behavior: 'smooth',
      });
    }
  }

  scrollToPage(pageIndex: number): void {
    if (this.trackElement) {
      this.trackElement.nativeElement.scrollLeft =
        pageIndex * 380 * this.itemsPerView;
      this.currentPage = pageIndex;
    }
  }

  onScroll(): void {
    this.updateScrollPosition();
  }

  private updateScrollPosition(): void {
    if (this.trackElement) {
      const element = this.trackElement.nativeElement;
      this.isAtStart = element.scrollLeft <= 10;
      this.isAtEnd =
        element.scrollLeft >= element.scrollWidth - element.clientWidth - 10;
      this.currentPage = Math.round(
        element.scrollLeft / (380 * this.itemsPerView)
      );
    }
  }

  getIndicators(): any[] {
    const totalPages = Math.ceil(this.cvTemplates.length / this.itemsPerView);
    return Array(totalPages).fill(0);
  }

  onCardHover(cv: CVTemplate): void {
    // Logique supplémentaire si nécessaire
  }

  onCardLeave(): void {
    // Logique supplémentaire si nécessaire
  }

  openPreview(cv: CVTemplate): void {
    this.selectedCV = cv;
    this.cvSelected.emit(cv);
  }

  closePreview(): void {
    this.selectedCV = null;
  }

  downloadCV(cv: CVTemplate, format: string): void {
    this.cvDownload.emit({ cv, format });
  }

  useTemplate(cv: CVTemplate): void {
    this.cvUseTemplate.emit(cv);
    this.closePreview();
  }
}
