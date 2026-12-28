import { ToastNotificationComponent } from './../../../composants/toast-notification/toast-notification.component';
import { Component } from '@angular/core';
import { HeaderComponent } from '../../../composants/header/header.component';
import { AppButtonComponent } from '../../../composants/app-button/app-button.component';
import { AppValidatorsComponent } from '../../../composants/app-validators/app-validators.component';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-register',
  imports: [
    HeaderComponent,
    AppButtonComponent,
    CommonModule,
    ReactiveFormsModule,
    FontAwesomeModule,
    FormsModule,
    AppValidatorsComponent,
    ToastNotificationComponent,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  registerForm!: FormGroup;
  isPasswordVisible = false;
  isConfirmPasswordVisible = false;
  isSubmitting = false;

  // Country selector
  isCountryMenuOpen = false;
  countrySearchQuery = '';
  selectedCountry = { flag: '🇨🇲', name: 'Cameroun', code: '+237' };

  countries = [
    { flag: '🇨🇲', name: 'Cameroun', code: '+237' },
    { flag: '🇫🇷', name: 'France', code: '+33' },
    { flag: '🇧🇪', name: 'Belgique', code: '+32' },
    { flag: '🇨🇭', name: 'Suisse', code: '+41' },
    { flag: '🇨🇦', name: 'Canada', code: '+1' },
    { flag: '🇺🇸', name: 'États-Unis', code: '+1' },
    { flag: '🇬🇧', name: 'Royaume-Uni', code: '+44' },
    { flag: '🇩🇪', name: 'Allemagne', code: '+49' },
    { flag: '🇪🇸', name: 'Espagne', code: '+34' },
    { flag: '🇮🇹', name: 'Italie', code: '+39' },
    { flag: '🇵🇹', name: 'Portugal', code: '+351' },
    { flag: '🇳🇱', name: 'Pays-Bas', code: '+31' },
    { flag: '🇸🇳', name: 'Sénégal', code: '+221' },
    { flag: '🇨🇮', name: "Côte d'Ivoire", code: '+225' },
    { flag: '🇲🇦', name: 'Maroc', code: '+212' },
    { flag: '🇹🇳', name: 'Tunisie', code: '+216' },
    { flag: '🇩🇿', name: 'Algérie', code: '+213' },
    { flag: '🇬🇦', name: 'Gabon', code: '+241' },
    { flag: '🇨🇩', name: 'RD Congo', code: '+243' },
    { flag: '🇧🇯', name: 'Bénin', code: '+229' },
  ];

  filteredCountries = [...this.countries];

  // FontAwesome icons
  faEye = faEye;
  faEyeSlash = faEyeSlash;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.registerForm = this.fb.group(
      {
        last_name: ['', [Validators.required, Validators.minLength(2)]],
        first_name: ['', [Validators.required, Validators.minLength(2)]],
        phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9,15}$/)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: this.passwordMatchValidator },
    );
  }

  // Validator personnalisé pour vérifier si les mots de passe correspondent
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (!password || !confirmPassword) {
      return null;
    }

    return password.value === confirmPassword.value
      ? null
      : { passwordMismatch: true };
  }

  togglePassword(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  toggleConfirmPassword(): void {
    this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
  }

  // Country selector methods
  toggleCountryMenu(): void {
    this.isCountryMenuOpen = !this.isCountryMenuOpen;
    if (this.isCountryMenuOpen) {
      this.countrySearchQuery = '';
      this.filteredCountries = [...this.countries];
    }
  }

  closeCountryMenu(): void {
    this.isCountryMenuOpen = false;
  }

  selectCountry(country: any): void {
    this.selectedCountry = country;
    this.isCountryMenuOpen = false;
  }

  filterCountries(): void {
    const query = this.countrySearchQuery.toLowerCase();
    this.filteredCountries = this.countries.filter(
      (country) =>
        country.name.toLowerCase().includes(query) ||
        country.code.includes(query),
    );
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.registerForm.get(fieldName);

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

    if (field?.hasError('pattern')) {
      if (fieldName === 'phone') {
        return 'Numéro de téléphone invalide';
      }
    }

    if (
      fieldName === 'confirmPassword' &&
      this.registerForm.hasError('passwordMismatch')
    ) {
      return 'Les mots de passe ne correspondent pas';
    }

    return '';
  }

  async onSubmit(): Promise<void> {
    if (!this.registerForm.valid) {
      Object.keys(this.registerForm.controls).forEach((key) => {
        this.registerForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;

    const formValue = this.registerForm.value;

    // ✅ Vérification sécurité
    if (!formValue.email || !formValue.password) {
      this.toastService.error('Email ou mot de passe manquant');
      this.isSubmitting = false;
      return;
    }

    const formData = {
      ...formValue,
      phoneWithCode: `${this.selectedCountry.code} ${formValue.phone}`,
    };

    try {
      // ✅ Register
      const res = await this.authService.register(formData);

      console.log(res.status, res.body);

      if (res.status === 201) {
        this.toastService.success(
          'Votre compte a été créé avec succès !',
          'Inscription',
          4000,
        );

        // ✅ Auto login
        const { email, password } = formData;

        const user = await this.authService.loginWithEmailAndPassword(
          email,
          password,
        );

        console.log('User connecté:', user);

        // ✅ Redirection
        this.router.navigate(['/app/app/create-cv/choice-model']);
      }
    } catch (err: any) {
      console.error(err);

      this.toastService.error(
        err?.error?.message || 'Erreur lors de la création du compte',
        'Erreur',
      );
    } finally {
      this.isSubmitting = false;
    }
  }

  onReset(): void {
    this.registerForm.reset();
    this.selectedCountry = { flag: '🇨🇲', name: 'Cameroun', code: '+237' };
  }

  onLogin(event: Event): void {
    event.preventDefault();
    console.log('Login clicked');
    // Navigation vers la page de connexion
    // this.router.navigate(['/login']);
  }
}
