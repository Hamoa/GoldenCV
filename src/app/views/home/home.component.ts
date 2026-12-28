import { Component } from '@angular/core';
import { LogoComponent } from '../../composants/logo/logo.component';
import { CarouselComponent } from '../../composants/carousel/carousel.component';
import { Router, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '../../composants/header/header.component';
import { GoldenButtonComponent } from '../../composants/golden-button/golden-button.component';
import { FooterComponent } from '../../composants/footer/footer.component';
import { CommonModule } from '@angular/common';
import { SliderComponent } from '../../composants/slider/slider.component';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AppValidatorsComponent } from '../../composants/app-validators/app-validators.component';

@Component({
  selector: 'app-home',
  imports: [
    GoldenButtonComponent,
    HeaderComponent,
    FooterComponent,
    CommonModule,
    ReactiveFormsModule,
    SliderComponent,
    AppValidatorsComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  baseNumber: number = 88615170; // Nombre de départ
  incrementSpeed: number = 16000000; // Vitesse d'incrémentation en millisecondes
  displayNumber: string[] = [];
  contactForm!: FormGroup;
  isSubmitting = false;
  showSuccessMessage = false;
  showErrorMessage = false;

  constructor(private fb: FormBuilder) {}

  cvTemplates = [
    {
      id: 1,
      name: 'CV Classique Pro',
      image: '/cv.png',
      category: 'Professionnel',
    },
    {
      id: 2,
      name: 'CV Moderne Créatif',
      image: '/cv.png',
      category: 'Créatif',
    },
    {
      id: 3,
      name: 'CV Minimaliste',
      image: '/cv.png',
      category: 'Épuré',
    },
    {
      id: 4,
      name: 'CV Executive',
      image: '/cv.png',
      category: 'Premium',
    },
    {
      id: 5,
      name: 'CV Technique',
      image: '/cv.png',
      category: 'Tech',
    },
    {
      id: 6,
      name: 'CV Élégant',
      image: '/cv.png',
      category: 'Design',
    },
  ];

  ngOnInit(): void {
    this.startCounter();
    this.initForm();
  }

  startCounter() {
    this.updateDisplay();
    setInterval(() => {
      this.baseNumber += this.getRandomIncrement();
      this.updateDisplay();
    }, this.incrementSpeed);
  }

  updateDisplay() {
    this.displayNumber = this.baseNumber.toString().split('');
  }

  getRandomIncrement(): number {
    return Math.floor(Math.random() * 5) + 1;
  }

  initForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    if (field?.hasError('email')) {
      return 'Email invalide';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} caractères requis`;
    }
    return '';
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      this.showSuccessMessage = false;
      this.showErrorMessage = false;

      // Simuler l'envoi (remplacer par votre API)
      setTimeout(() => {
        this.isSubmitting = false;
        this.showSuccessMessage = true;
        this.contactForm.reset();

        // Masquer le message après 5 secondes
        setTimeout(() => {
          this.showSuccessMessage = false;
        }, 5000);
      }, 2000);

      console.log('Form Data:', this.contactForm.value);
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.contactForm.controls).forEach((key) => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }
}
