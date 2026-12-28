import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { AppButtonComponent } from '../app-button/app-button.component';
import { LogoComponent } from '../logo/logo.component';
import { ActivatedRoute, Router } from '@angular/router';
import {
  TranslateModule,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    LogoComponent,
    AppButtonComponent,
    CommonModule,
    TranslateModule,
    TranslatePipe,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private translate = inject(TranslateService);
  @Input() currentPage: string = 'home';
  @Input() routeName: string = '';

  currentLanguage: string = 'FR';
  isLanguageMenuOpen: boolean = false;
  isMobileMenuOpen: boolean = false;

  // Profile related properties
  isLoggedIn: boolean = false; // À changer selon l'état de connexion
  isProfileMenuOpen: boolean = false;
  userName: string = 'Jean Dupont';
  userEmail: string = 'jean.dupont@example.com';
  userAvatar: string = ''; // URL de l'image ou vide pour afficher l'initiale

  languages = [
    { code: 'FR', name: 'Français', flag: '🇫🇷' },
    { code: 'EN', name: 'English', flag: '🇬🇧' },
    { code: 'ES', name: 'Español', flag: '🇪🇸' },
    { code: 'DE', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'IT', name: 'Italiano', flag: '🇮🇹' },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang) {
      this.currentLanguage = savedLang;
    }

    // Vérifier si l'utilisateur est connecté (à adapter selon votre logique)
    this.checkLoginStatus();
  }

  ngOnInit(): void {
    this.currentPage = this.route.snapshot.url.join('/');
    console.log('current page : ' + this.currentPage);
  }

  // Vérifier le statut de connexion
  checkLoginStatus(): void {
    const token = localStorage.getItem('token');
    this.isLoggedIn = !!token;

    if (this.isLoggedIn && token) {
      const payload = JSON.parse(atob(token.split('.')[1]));

      console.log('Decoded token payload:', payload);

      this.userName =
        payload.full_name ||
        payload.first_name + ' ' + payload.last_name ||
        'Utilisateur';
      this.userEmail = payload.email || '';
      this.userAvatar = payload.avatar_url || '';
    }
  }

  // Obtenir l'initiale du nom
  getUserInitial(): string {
    if (this.userName) {
      return this.userName.charAt(0).toUpperCase();
    }
    return 'U';
  }

  // Toggle profile menu
  toggleProfileMenu(): void {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
  }

  closeProfileMenu(): void {
    this.isProfileMenuOpen = false;
  }

  // Naviguer vers le profil
  navigateToProfile(): void {
    this.isProfileMenuOpen = false;
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';
    this.router.navigateByUrl('/app/app/create-cv/profile-user');
  }

  // Déconnexion
  logout(): void {
    this.isProfileMenuOpen = false;
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';

    // Nettoyer les données de session
    localStorage.removeItem('authToken');
    localStorage.removeItem('userInfo');

    this.isLoggedIn = false;

    // Rediriger vers la page d'accueil ou de connexion
    this.router.navigateByUrl('/home');

    console.log('Utilisateur déconnecté');
  }

  navigateToRegister() {
    this.router.navigateByUrl('/user/register');
  }

  navigateToLogin() {
    this.router.navigateByUrl('/user/login');
  }

  goToHome() {
    this.router.navigateByUrl('/home');
    console.log('Navigation vers home');
  }

  // Scroll vers une section
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      this.isMobileMenuOpen = false;
      document.body.style.overflow = '';
    }
  }

  // Toggle le menu mobile
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;

    if (this.isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  // Gestion des langues
  toggleLanguageMenu(): void {
    this.isLanguageMenuOpen = !this.isLanguageMenuOpen;
  }

  closeLanguageMenu(): void {
    this.isLanguageMenuOpen = false;
  }

  changeLanguage(langCode: string): void {
    this.currentLanguage = langCode;
    localStorage.setItem('selectedLanguage', langCode);
    this.isLanguageMenuOpen = false;
    console.log('Langue changée vers:', langCode);

    this.translate.use(langCode.toLowerCase());

    if (this.isMobileMenuOpen) {
      this.isMobileMenuOpen = false;
      document.body.style.overflow = '';
    }
  }

  goToSimulator(): void {
    this.router.navigateByUrl('/app/app/tools');
  }

  ngOnDestroy(): void {
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';
  }

  getCurrentFlag(): string {
    return (
      this.languages.find((l) => l.code === this.currentLanguage)?.flag ?? '🌐'
    );
  }
}
