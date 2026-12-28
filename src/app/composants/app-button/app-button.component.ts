import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter, Input } from '@angular/core';
import { AppComponent } from '../../app.component';

@Component({
  selector: 'app-app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app-button.component.html',
  styleUrl: './app-button.component.css',
})
export class AppButtonComponent {
  @Output() clicked = new EventEmitter();
  @Input() textColor: string = '#000000';
  @Input() color: string = '#ffffff';
  @Input() tcolor: string = '#000000';
  @Input() label: string = '';
  @Input() width: string = '';
  @Input() height: string = '';
  @Input() radius: string = '';
  @Input() type: string = 'button';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;

  handleClick() {
    if (!this.disabled && !this.loading) {
      this.clicked.emit();
    }
  }
}
