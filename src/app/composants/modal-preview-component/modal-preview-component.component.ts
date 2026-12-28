import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CVModel } from '../../views/administrator/modelscv/cv-card/cv_data';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-modal-preview-component',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './modal-preview-component.component.html',
  styleUrls: ['./modal-preview-component.component.css'],
})
export class ModalPreviewComponentComponent {
  @Input() cv!: CVModel;
  @Input() selectedColor: string = '';
  @Input() routeName: string = '';
  @Input() isOpen: boolean = false;
  @Input() isDemo: boolean = false;
  @Input() action: string = '';
  @Output() close = new EventEmitter();
  @Output() use = new EventEmitter();
  @Output() download = new EventEmitter();
  @Output() save = new EventEmitter();

  onClose() {
    this.close.emit();
  }

  onUse() {
    this.use.emit(this.cv);
  }

  onDownloadPDF() {
    this.download.emit(this.cv);
  }

  onSaveCv() {
    this.save.emit();
  }

  enCourDeDev() {
    alert('En cours de dev');
  }
}
