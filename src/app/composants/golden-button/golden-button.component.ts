import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-golden-button',
  imports: [CommonModule],
  templateUrl: './golden-button.component.html',
  styleUrl: './golden-button.component.css'
})
export class GoldenButtonComponent {
  @Input() label: string = '';
  @Input() width: string = '';
  @Output() clicked = new EventEmitter();

  handleAction(){
    this.clicked.emit();
  }
}
