import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  selector: 'app-loader-component',
  imports: [CommonModule],
  templateUrl: './loader-component.component.html',
  styleUrl: './loader-component.component.css',
})
export class LoaderComponent {
  @Input() isVisible: boolean = false;
  @Input() loaderStyle: number = 1; // 1 à 5
  @Input() loadingText: string = 'CHARGEMENT';

  show(): void {
    this.isVisible = true;
  }

  hide(): void {
    this.isVisible = false;
  }
}
