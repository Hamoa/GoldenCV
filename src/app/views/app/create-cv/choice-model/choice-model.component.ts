import { Component, ElementRef, ViewChild } from '@angular/core';
import { HeaderComponent } from '../../../../composants/header/header.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppButtonComponent } from '../../../../composants/app-button/app-button.component';
import { Router } from '@angular/router';
import {
  CvCardComponent,
  CVData,
  CVTemplate,
} from '../../../administrator/modelscv/cv-card/cv-card.component';
import { CVModel } from '../../../administrator/modelscv/cv-card/cv_data';
import { CvClassicModelPreviewComponent } from '../../../administrator/modelscv/cv-card/cv-classic-model-preview/cv-classic-model-preview.component';
import { CvSelectionService } from '../../../../core/services/cv-selection.service';
@Component({
  selector: 'app-choice-model',
  imports: [
    HeaderComponent,
    FormsModule,
    CommonModule,
    AppButtonComponent,
    CvCardComponent,
    CvClassicModelPreviewComponent,
  ],
  templateUrl: './choice-model.component.html',
  styleUrls: ['./choice-model.component.css'],
})
export class ChoiceModelComponent {
  @ViewChild('colorInput') colorInput!: ElementRef<HTMLInputElement>;

  // État des filtres
  isFiltersOpen = false;
  selectedColor = '';
  withPhoto = true;

  filters = {
    classic: false,
    modern: false,
    oneColumn: false,
    twoColumns: false,
  };

  //cv colors
  cvsColors: any[] = [
    { name: 'Rose', color: '#ec4899' },
    { name: 'Bleu Foncé', color: '#1e293b' },
    { name: 'Vert', color: '#10b981' },
    { name: 'Indigo', color: '#6366f1' },
    { name: 'Ambre', color: '#f59e0b' },
    { name: 'Cyan', color: '#0891b2' },
    { name: 'Rouge', color: '#e11d48' },
    { name: 'Violet', color: '#7c3aed' },
    { name: 'Vert Émeraude', color: '#059669' },
    { name: 'Rouge Foncé', color: '#dc2626' },
    { name: 'Lavande', color: '#8b5cf6' },
    { name: 'Turquoise', color: '#0d9488' },
    { name: 'Orange', color: '#f97316' },
    { name: 'Bleu', color: '#2563eb' },
    { name: 'Fuchsia', color: '#db2777' },
    { name: 'Vert Clair', color: '#65a30d' },
    { name: 'Orange Foncé', color: '#ea580c' },
  ];

  // Liste des CV (à remplacer par vos vraies données)
  cvs: any[] = [
    // Exemple de structure
    // { id: 1, style: 'classic', columns: 1, hasPhoto: false, color: '#b0b0b0' },
    // { id: 2, style: 'modern', columns: 1, hasPhoto: false, color: '#1a2b61' },
    // ... autres CV
    {
      id: '2',
      name: 'Marie Martin',
      title: 'Designer UX/UI',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#ec4899',
      photoUrl: '/profile.jpg',
    },
    {
      id: '3',
      name: 'Pierre Dubois',
      title: 'Chef de Projet',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#1e293b',
    },
    {
      id: '4',
      name: 'Sophie Laurent',
      title: 'Analyste de Données',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#10b981',
      photoUrl: '/profile.jpg',
    },
    {
      id: '5',
      name: 'Luc Bernard',
      title: 'Architecte Logiciel',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#6366f1',
    },
    {
      id: '6',
      name: 'Emma Petit',
      title: 'Product Manager',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#f59e0b',
      photoUrl: '/profile.jpg',
    },
    {
      id: '7',
      name: 'Thomas Robert',
      title: 'DevOps Engineer',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#0891b2',
      photoUrl: '/profile.jpg',
    },
    {
      id: '8',
      name: 'Julie Moreau',
      title: 'Marketing Digital',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#e11d48',
    },
    {
      id: '9',
      name: 'Nicolas Simon',
      title: 'Consultant IT',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#7c3aed',
      photoUrl: '/profile.jpg',
    },
    {
      id: '10',
      name: 'Camille Leroy',
      title: 'Responsable RH',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#059669',
    },
    {
      id: '11',
      name: 'Alexandre Roux',
      title: 'Ingénieur Data',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#dc2626',
      photoUrl: '/profile.jpg',
    },
    {
      id: '12',
      name: 'Laura Fournier',
      title: 'Business Analyst',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#8b5cf6',
      photoUrl: '/profile.jpg',
    },
    {
      id: '13',
      name: 'Vincent Girard',
      title: 'Scrum Master',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#0d9488',
    },
    {
      id: '14',
      name: 'Chloé Bonnet',
      title: 'Designer Graphique',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#f97316',
      photoUrl: '/profile.jpg',
    },
    {
      id: '15',
      name: 'Maxime Durand',
      title: 'Développeur Mobile',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#2563eb',
    },
    {
      id: '16',
      name: 'Sarah Lambert',
      title: 'Content Manager',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#db2777',
      photoUrl: '/profile.jpg',
    },
    {
      id: '17',
      name: 'Julien Fontaine',
      title: 'Administrateur Système',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#65a30d',
      photoUrl: '/profile.jpg',
    },
    {
      id: '18',
      name: 'Manon Rousseau',
      title: 'Community Manager',
      style: 'classic',
      columns: 1,
      hasPhoto: false,
      color: '#ea580c',
    },
  ];

  filteredCVs: any[] = [];

  constructor(
    private router: Router,
    private cvSelectionService: CvSelectionService,
  ) {
    this.filteredCVs = [...this.cvs];
  }

  // Toggle le menu des filtres sur mobile
  toggleFilters(): void {
    this.isFiltersOpen = !this.isFiltersOpen;

    // Empêcher le scroll du body quand les filtres sont ouverts
    if (this.isFiltersOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  // Ouvrir le sélecteur de couleur
  openColorPicker(): void {
    this.colorInput.nativeElement.click();
  }

  // Changer la couleur depuis le color picker
  changeColor(event: any): void {
    this.selectedColor = event.target.value;
    this.applyFilters();
  }

  // Sélectionner une couleur prédéfinie
  selectColor(color: string): void {
    this.selectedColor = color;
    this.applyFilters();
  }

  // Appliquer les filtres
  applyFilters(): void {
    this.filteredCVs = this.cvs.filter((cv) => {
      // Filtrer par style
      if (this.filters.classic && cv.style !== 'classic') return false;
      if (this.filters.modern && cv.style !== 'modern') return false;

      // Filtrer par colonnes
      if (this.filters.oneColumn && cv.columns !== 1) return false;
      if (this.filters.twoColumns && cv.columns !== 2) return false;

      // Filtrer par photo
      if (!this.withPhoto && cv.hasPhoto) return false;

      // Filtrer par couleur (si une couleur est sélectionnée)
      if (
        this.selectedColor &&
        this.selectedColor !== '' &&
        cv.color !== this.selectedColor
      ) {
        return false;
      }

      return true;
    });

    // Fermer les filtres sur mobile après application
    if (window.innerWidth <= 768 && this.isFiltersOpen) {
      this.toggleFilters();
    }
  }

  // Réinitialiser tous les filtres
  resetFilters(): void {
    this.filters = {
      classic: false,
      modern: false,
      oneColumn: false,
      twoColumns: false,
    };
    this.selectedColor = '';
    this.withPhoto = true;
    this.filteredCVs = [...this.cvs];
  }

  // Obtenir le texte du résultat de filtre
  getFilterResultText(): string {
    const count = this.filteredCVs.length;
    const activeFilters = this.getActiveFiltersCount();

    if (activeFilters === 0) {
      return `${count} CV disponibles`;
    } else {
      return `${count} CV trouvé${count > 1 ? 's' : ''} avec vos filtres`;
    }
  }

  // Compter les filtres actifs
  private getActiveFiltersCount(): number {
    let count = 0;
    if (this.filters.classic) count++;
    if (this.filters.modern) count++;
    if (this.filters.oneColumn) count++;
    if (this.filters.twoColumns) count++;
    if (!this.withPhoto) count++;
    if (this.selectedColor && this.selectedColor !== '') count++;
    return count;
  }

  ngOnInit(): void {}

  // Nettoyer au destroy
  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  navigateToWizardCV() {
    this.router
      .navigateByUrl('/app/app/create-cv/cv-wizard')
      .then((success) => {
        console.log('Navigation result success:', success);
      })
      .catch((error) => {
        console.log('Navigation result error:', error);
      });
  }

  selectedsColor: string = '#3b82f6';
  withPhotos: boolean = false;

  // Données du CV (peuvent venir d'un formulaire)
  cvDataFromForm: CVData = {
    nom: 'Jean Dupont',
    poste: 'Développeur Full Stack',
    email: 'jean@email.com',
    telephone: '+33 6 12 34 56 78',
    adresse: 'Paris, France',
    profil: 'Mon profil professionnel...',
    experiences: [
      {
        poste: 'Développeur Senior',
        entreprise: 'Tech Solutions',
        periode: '2020 - Présent',
        description: 'Description...',
      },
    ],
    education: [
      {
        diplome: 'Master Informatique',
        etablissement: 'Université',
        annee: '2018',
      },
    ],
    loisirs: ['Sport', 'Lecture', 'Voyage'],
  };

  onTemplateSelected(template: CVTemplate): void {
    console.log('Template sélectionné:', template);
    // Naviguer vers une autre page ou autre action
  }

  // Dans votre composant parent
  isPreviewModalOpen = false;
  selectedCV: CVModel | null = null;

  onUseCv(cv: CVModel) {
    this.cvSelectionService.selectCV(cv);
    this.navigateToWizardCV();
    if (this.isPreviewModalOpen == true) {
      this.onClosePreview();
    }
  }

  onPreviewCV(cv: CVModel) {
    this.selectedCV = cv;
    this.isPreviewModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  onClosePreview() {
    this.isPreviewModalOpen = false;
    this.selectedCV = null;
    document.body.style.overflow = 'auto';
  }
}
