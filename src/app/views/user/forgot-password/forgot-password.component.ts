import { AuthService } from './../../../core/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../../composants/header/header.component';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LoaderComponent } from '../../../composants/loader-component/loader-component.component';
import { ToastNotificationComponent } from '../../../composants/toast-notification/toast-notification.component';
import { ToastService } from '../../../core/services/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [
    HeaderComponent,
    CommonModule,
    ReactiveFormsModule,
    LoaderComponent,
    ToastNotificationComponent,
  ],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent implements OnInit {
  code: string[] = ['', '', '', ''];
  error: boolean = false;
  success: boolean = false;
  loading: boolean = false;
  emailForm!: FormGroup;
  passwordForm!: FormGroup;
  currentStep: number = 0;
  emailStore: string = '';

  constructor(
    private authService: AuthService,
    private toastService: ToastService,
    private router: Router,
    private fb: FormBuilder,
  ) {}
  ngOnInit(): void {
    this.initEmailForm();
    this.initPasswordForm();
  }
  initEmailForm(): void {
    this.emailForm = this.fb.group({
      email: [
        '',
        [Validators.required, Validators.email], // 👈 tableau
      ],
    });
  }

  initPasswordForm(): void {
    this.passwordForm = this.fb.group(
      {
        password: ['', [Validators.required, Validators.minLength(6)]],
      },
      //{ validators: this.passwordMatchValidator },
    );
  }

  // private passwordMatchValidator(
  //   group: FormGroup,
  // ): { [key: string]: boolean } | null {
  //   const password = group.get('password')?.value;
  //   const confirmPassword = group.get('confirmPassword')?.value;

  //   if (password !== confirmPassword) {
  //     return { passwordMismatch: true };
  //   }
  //   return null;
  // }

  onInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Garder seulement les chiffres
    value = value.replace(/\D/g, '');

    // Garder seulement le dernier chiffre entré
    if (value.length > 1) {
      value = value.slice(-1);
    }

    input.value = value;
    this.code[index] = value;

    // Passer au champ suivant si un chiffre est entré
    if (value && index < 3) {
      setTimeout(() => {
        const nextInput = document.getElementById(
          `code-${index + 1}`,
        ) as HTMLInputElement;
        if (nextInput) {
          nextInput.focus();
          nextInput.select();
        }
      }, 10);
    }

    this.error = false;
  }

  onKeyDown(event: KeyboardEvent, index: number): void {
    const input = event.target as HTMLInputElement;

    // Gérer la touche Backspace
    if (event.key === 'Backspace') {
      if (!input.value && index > 0) {
        // Si le champ est vide, aller au champ précédent
        setTimeout(() => {
          const prevInput = document.getElementById(
            `code-${index - 1}`,
          ) as HTMLInputElement;
          if (prevInput) {
            prevInput.focus();
            prevInput.select();
          }
        }, 10);
      } else {
        // Effacer le champ actuel
        input.value = '';
        this.code[index] = '';
      }
    }

    // Gérer la touche Delete
    if (event.key === 'Delete') {
      input.value = '';
      this.code[index] = '';
    }

    // Gérer les flèches gauche/droite
    if (event.key === 'ArrowLeft' && index > 0) {
      setTimeout(() => {
        const prevInput = document.getElementById(
          `code-${index - 1}`,
        ) as HTMLInputElement;
        if (prevInput) {
          prevInput.focus();
          prevInput.select();
        }
      }, 10);
    }

    if (event.key === 'ArrowRight' && index < 3) {
      setTimeout(() => {
        const nextInput = document.getElementById(
          `code-${index + 1}`,
        ) as HTMLInputElement;
        if (nextInput) {
          nextInput.focus();
          nextInput.select();
        }
      }, 10);
    }
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text') || '';
    const digits = pastedData.replace(/\D/g, '').slice(0, 4);

    for (let i = 0; i < digits.length; i++) {
      this.code[i] = digits[i];
      const input = document.getElementById(`code-${i}`) as HTMLInputElement;
      if (input) {
        input.value = digits[i];
      }
    }

    // Focus sur le dernier champ rempli ou le suivant
    const lastIndex = Math.min(digits.length, 3);
    const lastInput = document.getElementById(
      `code-${lastIndex}`,
    ) as HTMLInputElement;
    if (lastInput) {
      lastInput.focus();
    }
  }

  clearCode(): void {
    this.code = ['', '', '', ''];
    for (let i = 0; i < 4; i++) {
      const input = document.getElementById(`code-${i}`) as HTMLInputElement;
      if (input) {
        input.value = '';
      }
    }
    const firstInput = document.getElementById('code-0') as HTMLInputElement;
    if (firstInput) {
      firstInput.focus();
    }
  }

  // Fonction unique pour gérer toutes les étapes via le bouton "Suivant"
  async onSubmitEmail(): Promise<void> {
    this.loading = true;
    this.error = false;

    try {
      // ÉTAPE 0: Soumettre l'email
      if (this.currentStep === 0) {
        if (this.emailForm.invalid) {
          this.loading = false;
          return;
        }

        const email = this.emailForm.get('email')?.value;
        this.emailStore = email;

        const res = await this.authService.resetPassword(email);
        console.log('this.authService.resetPassword :', res.status);

        if (res.status === 200) {
          this.currentStep = 1; // Passer à l'étape du code OTP
          this.toastService.success(
            'Un code de vérification a été envoyé à votre email',
            'Email envoyé',
          );
          this.error = false;
        } else if (res.status === 404) {
          this.error = true;
          console.error('Email non trouvé');
        }
      }

      // ÉTAPE 1: Vérifier le code OTP (géré par le bouton "Vérifier le code")
      // Cette étape est gérée séparément par verifyCode()

      // ÉTAPE 2: Confirmer le nouveau mot de passe
      else if (this.currentStep === 2) {
        if (this.passwordForm.invalid) {
          this.loading = false;
          return;
        }

        const otp = this.code.join('');
        const newPassword = this.passwordForm.get('password')?.value;

        console.log(
          'email final :' +
            this.emailStore +
            'otp final : ' +
            otp +
            'newPassword : ' +
            newPassword,
        );

        const res = await this.authService.confirmReset(
          this.emailStore,
          otp,
          newPassword,
        );
        console.log('this.authService.confirmReset : ' + res.status);
        if (res.status === 200) {
          this.error = false;
          this.toastService.success(
            'Votre mot de passe a été modifié avec succès',
            'Succès',
            3000,
          );
          //Redirection après 3 secondes
          setTimeout(() => {
            this.router.navigateByUrl('/user/login');
          }, 3000);
        } else {
          this.error = true;
          console.error('Erreur lors de la réinitialisation du mot de passe');
        }
      }
    } catch (error) {
      this.error = true;
      console.error('Erreur:', error);
    } finally {
      this.loading = false;
    }
  }

  // Fonction séparée pour vérifier le code OTP (appelée par le bouton "Vérifier le code")
  async verifyCode(): Promise<void> {
    this.loading = true;
    this.error = false;
    this.success = false;

    const otp = this.code.join('');
    console.log('Email ' + this.emailStore + ', OTP : ' + otp);
    if (otp.length !== 4) {
      this.error = true;
      this.loading = false;
      return;
    }

    console.log('Vérification OTP :', otp);

    try {
      const res = await this.authService.controlOTP(this.emailStore, otp);

      if (res.status === 200) {
        this.success = true;
        this.currentStep = 2; // Passer à l'étape de modification du mot de passe
        this.error = false;
      } else {
        this.error = true;
        this.success = false;
        this.code = ['', '', '', ''];
        this.toastService.error('Le code saisi est invalide', 'Code incorrect');
        console.error('Code OTP invalide');
      }
    } catch (error) {
      this.error = true;
      this.success = false;
      this.code = ['', '', '', ''];
      console.error('Erreur lors de la vérification du code:', error);
    } finally {
      this.loading = false;
    }
  }

  // Renvoyer le code OTP
  async resendCode(): Promise<void> {
    this.loading = true;
    this.error = false;

    const email = this.emailForm.get('email')?.value;

    try {
      const res = await this.authService.resetPassword(email);

      if (res.status === 200) {
        this.code = ['', '', '', ''];
        console.log('Code renvoyé avec succès');
        alert('Un nouveau code a été envoyé à votre email');
      }
    } catch (error) {
      this.error = true;
      console.error('Erreur lors du renvoi du code:', error);
    } finally {
      this.loading = false;
    }
  }

  previousStep(): void {
    if (this.currentStep > 0 || this.currentStep == 2) {
      this.currentStep -= 1;
    } else {
      return;
    }
  }
}
