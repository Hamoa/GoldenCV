import { Component, ElementRef, NgZone, ViewChild } from '@angular/core';
import { HeaderComponent } from '../../../composants/header/header.component';
import { AppButtonComponent } from '../../../composants/app-button/app-button.component';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Router } from '@angular/router';
import { LoaderComponent } from '../../../composants/loader-component/loader-component.component';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AppValidatorsComponent } from '../../../composants/app-validators/app-validators.component';
import { AuthService } from '../../../core/services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { ToastService } from '../../../core/services/toast.service';
import { ToastNotificationComponent } from '../../../composants/toast-notification/toast-notification.component';

@Component({
  selector: 'app-login',
  imports: [
    HeaderComponent,
    AppButtonComponent,
    FontAwesomeModule,
    ReactiveFormsModule,
    LoaderComponent,
    AppValidatorsComponent,
    ToastNotificationComponent,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  faGoogle = faGoogle;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  isPasswordVisible = false;
  isLoading = false;
  passwordinput = document.getElementById('passwordinput');
  currentType: any;
  loginForm!: FormGroup;
  isSubmitting = false;
  loading = false;
  error: string | null = null;
  @ViewChild('passwordInput') passwordInput!: ElementRef;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService,
    private toastService: ToastService,
    private ngZone: NgZone,
  ) {}

  ngAfterViewInit(): void {
    if (this.passwordInput) {
      this.passwordInput.nativeElement.setAttribute('type', 'password');
    }
  }
  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.error = null;
    this.isLoading = true;

    try {
      // ✅ ATTENDRE la réponse du backend
      const response = await this.authService.loginWithEmailAndPassword(
        email,
        password,
      );

      // ✅ Si login OK
      if (response) {
        this.toastService.success(
          'Connexion réussie. Bienvenue !',
          'Succès',
          3000,
        );

        setTimeout(() => {
          this.router.navigate(['/app/app/create-cv/choice-model']);
        }, 1000);
      }
    } catch (error: any) {
      // ✅ Si erreur backend (401, 404, etc.)
      this.toastService.error(
        error?.error?.message || 'Identifiants incorrects',
        'Connexion refusée',
        4000,
      );
    } finally {
      this.isLoading = false;
    }
  }

  login(): void {
    this.error = null;

    this.authService
      .loginWithGoogle()
      .then((user) => {
        if (!user) {
          this.error = 'Connexion Google échouée';
          return;
        }

        this.ngZone.run(() => {
          this.router.navigate(['/app/app/create-cv/choice-model']);
        });
      })
      .catch((error) => {
        console.error(error);
        this.error = 'Connexion Google échouée';
      });
  }

  // togglePassword(): void {
  //   const inputElement = this.passwordInput.nativeElement;
  //   const currentType = inputElement.getAttribute('type');
  //   console.log('salutttttttttttttttt');
  //   if (currentType === 'password') {
  //     inputElement.setAttribute('type', 'text');
  //     this.isPasswordVisible = true;
  //   } else {
  //     inputElement.setAttribute('type', 'password');
  //     this.isPasswordVisible = false;
  //   }
  // }

  togglePassword(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }
  private getLoginErrorMessage(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return 'Impossible de contacter le serveur';
    }

    const messages: Record<number, string> = {
      400: err.error?.message || 'Données invalides',
      401: 'Email ou mot de passe incorrect',
      403: 'Accès refusé',
      404: 'Service introuvable',
      500: 'Erreur serveur',
    };

    return messages[err.status] || 'Erreur inattendue';
  }

  navigateToChangePassword(): void {
    this.router.navigateByUrl('/user/forgot-password');
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.loginForm.get(fieldName);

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

  // onSubmit(): void {
  //   if (this.loginForm.valid) {
  //     this.isSubmitting = true;

  //     // Simuler une connexion (remplacer par votre API)
  //     console.log('Login data:', this.loginForm.value);

  //     setTimeout(() => {
  //       this.isSubmitting = false;
  //       // Redirection après connexion réussie
  //       // this.router.navigate(['/dashboard']);
  //     }, 2000);
  //   } else {
  //     // Marquer tous les champs comme touchés pour afficher les erreurs
  //     Object.keys(this.loginForm.controls).forEach((key) => {
  //       this.loginForm.get(key)?.markAsTouched();
  //     });
  //   }
  // }
}
