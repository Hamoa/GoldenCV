import { animate, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-app-validators',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app-validators.component.html',
  styleUrl: './app-validators.component.css',
})
export class AppValidatorsComponent {
  @Input() message: string = '';
  @Input() show: boolean = false;
}
