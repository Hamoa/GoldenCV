import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormArray,
  FormsModule,
} from '@angular/forms';
import { HeaderComponent } from '../../../../composants/header/header.component';
import { CvSelectionService } from '../../../../core/services/cv-selection.service';
import { CVModel } from '../../../administrator/modelscv/cv-card/cv_data';
import { CvCardComponent } from '../../../administrator/modelscv/cv-card/cv-card.component';
import { CvClassicModelPreviewComponent } from '../../../administrator/modelscv/cv-card/cv-classic-model-preview/cv-classic-model-preview.component';
import { LoaderComponent } from '../../../../composants/loader-component/loader-component.component';
import { CvService } from '../../../../core/services/cv.service';
import { Cv } from '../../../../core/interfaces/cv.interface';
import { UserService } from '../../../../core/services/user.service';
import { ToastService } from '../../../../core/services/toast.service';
import { Router } from '@angular/router';

interface Step {
  id: number;
  title: string;
  completed: boolean;
}

interface CVTemplate {
  id: number;
  name: string;
  category: string;
  image: string;
}

@Component({
  selector: 'app-cv-wizard',
  standalone: true,
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate(
          '400ms ease-out',
          style({ opacity: 1, transform: 'translateX(0)' }),
        ),
      ]),
      transition(':leave', [
        animate(
          '400ms ease-in',
          style({ opacity: 0, transform: 'translateX(-50px)' }),
        ),
      ]),
    ]),
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HeaderComponent,
    CvCardComponent,
    CvClassicModelPreviewComponent,
    FormsModule,
    LoaderComponent,
  ],
  templateUrl: './cv-wizard.component.html',
  styleUrls: ['./cv-wizard.component.css'],
})
export class CvWizardComponent implements OnInit, OnDestroy {
  // ─── Clé localStorage ────────────────────────────────────────────────────────
  private readonly STORAGE_KEY = 'cv_wizard_state';

  // ─── State ───────────────────────────────────────────────────────────────────
  currentStep: number = 2;
  currentSubStep: string = 'coordonnees';
  completionPercentage: number = 0;
  photoUrl: string = '';
  isDownloading: boolean = false;
  loading: boolean = false;
  downloadSuccess: boolean = false;
  actionButton: string = '';
  selectedCvModel: CVModel | null = null;
  cvData: Cv | null = null;
  isPreviewModalOpen: boolean = false;
  isDemo: boolean = false;
  typeDowload: string = '';

  subSteps: string[] = [
    'coordonnees',
    'experiences',
    'competences',
    'educations',
    'profil',
    'langues',
    'interets',
  ];

  completedSubSteps: Set<string> = new Set();

  // ─── Formulaires ─────────────────────────────────────────────────────────────
  coordonneesForm!: FormGroup;
  experiencesForm!: FormGroup;
  educationsForm!: FormGroup;
  competencesForm!: FormGroup;
  profilForm!: FormGroup;
  languesForm!: FormGroup;
  interetsForm!: FormGroup;

  // ─── Hobbies ─────────────────────────────────────────────────────────────────
  availableHobbies: string[] = [
    'Équitation',
    'Voyages',
    'Bénévolat',
    'Lecture',
    'Musique',
    'Cinéma',
    'Sport',
    'Cuisine',
    'Photographie',
    'Jardinage',
    'Danse',
    'Théâtre',
    'Peinture',
    'Randonnée',
    'Natation',
  ];

  selectedHobbies: string[] = [];
  customHobby: string = '';

  constructor(
    private fb: FormBuilder,
    private cvSelectionService: CvSelectionService,
    private cvService: CvService,
    private userService: UserService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private location: Location,
  ) {}

  // ─── Lifecycle ───────────────────────────────────────────────────────────────

  ngOnInit(): void {
    this.initForms();
    this.restoreState(); // ← restaure AVANT les observers
    this.setupFormObservers();
    this.cvSelectionService.selectedCV$.subscribe((cv) => {
      if (cv) {
        this.selectedCvModel = cv;
        this.updateCvData();
        this.saveState();
      }
    });
  }

  ngOnDestroy(): void {
    this.cvSelectionService.clearSelection();
    // NE PAS appeler clearState() ici : on conserve le brouillon
  }

  // ─── Persistence ─────────────────────────────────────────────────────────────

  private saveState(): void {
    const state = {
      currentStep: this.currentStep,
      currentSubStep: this.currentSubStep,
      completedSubSteps: Array.from(this.completedSubSteps),
      photoUrl: this.photoUrl,
      selectedHobbies: this.selectedHobbies,
      availableHobbies: this.availableHobbies,
      coordonnees: this.coordonneesForm.value,
      experiences: this.experiencesForm.value,
      educations: this.educationsForm.value,
      competences: this.competencesForm.value,
      profil: this.profilForm.value,
      langues: this.languesForm.value,
      selectedCvModel: this.selectedCvModel,
    };
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Impossible de sauvegarder dans localStorage', e);
    }
  }

  private clearState(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  private restoreState(): void {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return;
      const state = JSON.parse(raw);

      // Navigation
      this.currentStep = state.currentStep ?? 2;
      this.currentSubStep = state.currentSubStep ?? 'coordonnees';
      this.completedSubSteps = new Set(state.completedSubSteps ?? []);
      this.photoUrl = state.photoUrl ?? '';
      this.selectedHobbies = state.selectedHobbies ?? [];
      this.availableHobbies = state.availableHobbies ?? this.availableHobbies;

      // Modèle CV (style / couleur / template)
      if (state.selectedCvModel) {
        this.selectedCvModel = state.selectedCvModel;
        // Si le service expose une méthode publique de sélection, décommente :
        // this.cvSelectionService.selectCV(state.selectedCvModel);
      }

      // Coordonnées
      if (state.coordonnees) {
        this.coordonneesForm.patchValue(state.coordonnees, {
          emitEvent: false,
        });
      }

      // Expériences (FormArray)
      if (state.experiences?.experiences?.length) {
        const expArray = state.experiences.experiences;
        while (this.experiences.length < expArray.length) {
          this.experiences.push(this.createExperience());
        }
        this.experiencesForm.patchValue(
          { experiences: expArray },
          { emitEvent: false },
        );
      }

      // Educations (FormArray)
      if (state.educations?.educations?.length) {
        const eduArray = state.educations.educations;
        while (this.educations.length < eduArray.length) {
          this.educations.push(this.createEducation());
        }
        this.educationsForm.patchValue(
          { educations: eduArray },
          { emitEvent: false },
        );
      }

      // Compétences (FormArray)
      if (state.competences?.competences?.length) {
        const compArray = state.competences.competences;
        while (this.competences.length < compArray.length) {
          this.competences.push(this.createCompetence());
        }
        this.competencesForm.patchValue(
          { competences: compArray },
          { emitEvent: false },
        );
      }

      // Profil
      if (state.profil) {
        this.profilForm.patchValue(state.profil, { emitEvent: false });
      }

      // Langues (FormArray)
      if (state.langues?.langues?.length) {
        const langArray = state.langues.langues;
        while (this.langues.length < langArray.length) {
          this.langues.push(this.createLangue());
        }
        this.languesForm.patchValue(
          { langues: langArray },
          { emitEvent: false },
        );
      }

      this.updateCompletion();
      this.updateCvData();
    } catch (e) {
      console.warn('Erreur de restauration du state :', e);
      this.clearState();
    }
  }

  // ─── Init forms ──────────────────────────────────────────────────────────────

  initForms(): void {
    this.coordonneesForm = this.fb.group({
      prenom: ['', Validators.required],
      nom: ['', Validators.required],
      title: [''],
      adresse: [''],
      codePostal: [''],
      ville: [''],
      telephone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    this.experiencesForm = this.fb.group({
      experiences: this.fb.array([this.createExperience()]),
    });

    this.educationsForm = this.fb.group({
      educations: this.fb.array([this.createEducation()]),
    });

    this.competencesForm = this.fb.group({
      competences: this.fb.array([this.createCompetence()]),
    });

    this.profilForm = this.fb.group({
      description: ['', Validators.maxLength(500)],
    });

    this.languesForm = this.fb.group({
      langues: this.fb.array([this.createLangue()]),
    });

    this.interetsForm = this.fb.group({
      description: [''],
    });
  }

  private setupFormObservers(): void {
    const forms = [
      this.coordonneesForm,
      this.experiencesForm,
      this.competencesForm,
      this.educationsForm,
      this.profilForm,
      this.languesForm,
      this.interetsForm,
    ];
    forms.forEach((form) => {
      form.valueChanges.subscribe(() => {
        this.updateCvData();
        this.updateCompletion();
        this.saveState(); // ← persiste à chaque frappe
      });
    });
  }

  // ─── FormArray getters ───────────────────────────────────────────────────────

  get experiences(): FormArray {
    return this.experiencesForm.get('experiences') as FormArray;
  }

  get educations(): FormArray {
    return this.educationsForm.get('educations') as FormArray;
  }

  get competences(): FormArray {
    return this.competencesForm.get('competences') as FormArray;
  }

  get langues(): FormArray {
    return this.languesForm.get('langues') as FormArray;
  }

  // ─── FormGroup factories ─────────────────────────────────────────────────────

  createExperience(): FormGroup {
    return this.fb.group({
      poste: [''],
      entreprise: [''],
      dateDebut: [''],
      dateFin: [''],
      description: [''],
    });
  }

  createEducation(): FormGroup {
    return this.fb.group({
      level: [''],
      institution: [''],
      dateDebut: [''],
      dateFin: [''],
      description: [''],
    });
  }

  createCompetence(): FormGroup {
    return this.fb.group({ nom: [''] });
  }

  createLangue(): FormGroup {
    return this.fb.group({ nom: [''], niveau: [''] });
  }

  // ─── Add / Remove ────────────────────────────────────────────────────────────

  addExperience(): void {
    this.experiences.push(this.createExperience());
  }
  removeExperience(index: number): void {
    this.experiences.removeAt(index);
    this.saveState();
  }

  addEducation(): void {
    this.educations.push(this.createEducation());
  }
  removeEducation(index: number): void {
    this.educations.removeAt(index);
    this.saveState();
  }

  addCompetence(): void {
    this.competences.push(this.createCompetence());
  }
  removeCompetence(index: number): void {
    if (this.competences.length > 1) {
      this.competences.removeAt(index);
      this.saveState();
    }
  }

  addLangue(): void {
    this.langues.push(this.createLangue());
  }
  removeLangue(index: number): void {
    if (this.langues.length > 1) {
      this.langues.removeAt(index);
      this.saveState();
    }
  }

  // ─── Hobbies ─────────────────────────────────────────────────────────────────

  addToSelected(hobby: string): void {
    this.selectedHobbies.push(hobby);
    this.availableHobbies = this.availableHobbies.filter((h) => h !== hobby);
    this.updateCvData();
    this.saveState();
  }

  removeFromSelected(hobby: string): void {
    this.availableHobbies.push(hobby);
    this.availableHobbies.sort();
    this.selectedHobbies = this.selectedHobbies.filter((h) => h !== hobby);
    this.updateCvData();
    this.saveState();
  }

  addCustomHobby(): void {
    const trimmedHobby = this.customHobby.trim();
    if (
      trimmedHobby &&
      !this.selectedHobbies.includes(trimmedHobby) &&
      !this.availableHobbies.includes(trimmedHobby)
    ) {
      this.selectedHobbies.push(trimmedHobby);
      this.customHobby = '';
      this.updateCvData();
      this.saveState();
    }
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addCustomHobby();
    }
  }

  // ─── Navigation ──────────────────────────────────────────────────────────────

  goToSubStep(step: string): void {
    if (this.currentStep === 2) {
      this.currentSubStep = step;
      this.saveState();
    }
  }

  nextSubStep(): void {
    this.completedSubSteps.add(this.currentSubStep);
    const currentIndex = this.subSteps.indexOf(this.currentSubStep);
    if (currentIndex < this.subSteps.length - 1) {
      this.currentSubStep = this.subSteps[currentIndex + 1];
    } else {
      this.currentStep = 3;
      this.completionPercentage = 100;
    }
    this.saveState();
  }

  previousSubStep(): void {
    const currentIndex = this.subSteps.indexOf(this.currentSubStep);
    if (currentIndex > 0) {
      this.currentSubStep = this.subSteps[currentIndex - 1];
    }
    this.saveState();
  }

  isFirstSubStep(): boolean {
    return this.currentSubStep === this.subSteps[0];
  }
  isLastSubStep(): boolean {
    return this.currentSubStep === this.subSteps[this.subSteps.length - 1];
  }
  isSubStepCompleted(step: string): boolean {
    return this.completedSubSteps.has(step);
  }

  // ─── Preview ─────────────────────────────────────────────────────────────────

  show(): void {
    alert('helloTalkkkkkkkkkkkkkkkkkkkkk');
  }

  onPreviewCV(): void {
    this.isDemo = true;
    this.updateCvData();
    this.isPreviewModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  onPreviewCvForPdfWord(typeDowload: string): void {
    this.isDemo = false;
    if (typeDowload === 'save') {
      this.actionButton = 'save';
    }
    if (typeDowload === 'pdf') {
      this.actionButton = 'pdf';
    }
    if (typeDowload === 'word') {
      alert('En cours de développement  !!!');
      return;
    }
    this.typeDowload = typeDowload;
    this.updateCvData();
    this.isPreviewModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  onClosePreview(): void {
    this.isPreviewModalOpen = false;
    document.body.style.overflow = 'auto';
  }

  // ─── Step 3 actions ──────────────────────────────────────────────────────────

  backToEditing(): void {
    this.currentStep = 2;
    this.currentSubStep = 'coordonnees';
    this.saveState();
  }

  changeTemplate(): void {
    alert(
      'Fonctionnalité : Changer de modèle de CV - En cours de développement',
    );
  }
  changeColors(): void {
    alert(
      'Fonctionnalité : Modifier les couleurs du CV - En cours de développement',
    );
  }
  editSections(): void {
    this.backToEditing();
  }

  downloadCV(format: 'pdf' | 'word'): void {
    console.log(`Téléchargement du CV en ${format.toUpperCase()}`, this.cvData);
  }

  sendByEmail(): void {
    alert(
      'Fonctionnalité : Envoyer le CV par email - En cours de développement',
    );
  }

  copyLink(): void {
    navigator.clipboard.writeText(window.location.href).then(() => {
      alert('Lien copié dans le presse-papier !');
    });
  }

  saveToCloud(): void {
    alert(
      'Fonctionnalité : Sauvegarder dans le cloud - En cours de développement',
    );
  }

  createNewCV(): void {
    if (
      confirm(
        'Voulez-vous créer un nouveau CV ? Les modifications non sauvegardées seront perdues.',
      )
    ) {
      // Reset des FormArrays avant reset du form
      while (this.experiences.length > 1) this.experiences.removeAt(1);
      while (this.educations.length > 1) this.educations.removeAt(1);
      while (this.competences.length > 1) this.competences.removeAt(1);
      while (this.langues.length > 1) this.langues.removeAt(1);

      this.coordonneesForm.reset();
      this.experiencesForm.reset();
      this.competencesForm.reset();
      this.educationsForm.reset();
      this.profilForm.reset();
      this.languesForm.reset();
      this.interetsForm.reset();

      this.currentStep = 2;
      this.currentSubStep = 'coordonnees';
      this.completedSubSteps.clear();
      this.photoUrl = '';
      this.completionPercentage = 0;
      this.cvData = null;
      this.selectedHobbies = [];
      this.availableHobbies = [
        'Équitation',
        'Voyages',
        'Bénévolat',
        'Lecture',
        'Musique',
        'Cinéma',
        'Sport',
        'Cuisine',
        'Photographie',
        'Jardinage',
        'Danse',
        'Théâtre',
        'Peinture',
        'Randonnée',
        'Natation',
      ];

      this.clearState(); // ← purge le brouillon
    }
  }

  // ─── Photo ───────────────────────────────────────────────────────────────────

  uploadPhoto(): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.photoUrl = e.target.result;
          this.updateCvData();
          this.saveState(); // ← persiste la photo (base64)
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }

  // ─── Completion ──────────────────────────────────────────────────────────────

  updateCompletion(): void {
    let totalFields = 0;
    let filledFields = 0;

    Object.keys(this.coordonneesForm.controls).forEach((key) => {
      totalFields++;
      const value = this.coordonneesForm.get(key)?.value;
      if (value && value.toString().trim() !== '') filledFields++;
    });

    this.experiences.controls.forEach((exp) => {
      Object.keys(exp.value).forEach((key) => {
        totalFields++;
        if (exp.get(key)?.value) filledFields++;
      });
    });

    totalFields += this.competences.length;
    this.competences.controls.forEach((comp) => {
      if (comp.get('nom')?.value) filledFields++;
    });

    totalFields++;
    if (this.profilForm.get('description')?.value) filledFields++;

    this.langues.controls.forEach((lang) => {
      totalFields += 2;
      if (lang.get('nom')?.value) filledFields++;
      if (lang.get('niveau')?.value) filledFields++;
    });

    totalFields++;
    if (this.interetsForm.get('description')?.value) filledFields++;

    this.completionPercentage = Math.min(
      Math.round((filledFields / totalFields) * 100),
      100,
    );
  }

  // ─── Update cvData ───────────────────────────────────────────────────────────

  private updateCvData(): void {
    const coordonnees = this.coordonneesForm.value;
    const experiences = this.experiencesForm.value.experiences || [];
    const educations = this.educationsForm.value.educations || [];
    const competences = this.competencesForm.value.competences || [];
    const langues = this.languesForm.value.langues || [];

    this.cvData = {
      ...this.cvData,
      id: '',
      userId: this.cvData?.userId || '',
      title: coordonnees.title || 'Mon CV',
      file: '',

      profile: {
        id: this.cvData?.profile?.id || '',
        lastname: coordonnees.nom,
        firstname: coordonnees.prenom,
        adress: [coordonnees.adresse, coordonnees.codePostal, coordonnees.ville]
          .filter(Boolean)
          .join(' '),
        phone: coordonnees.telephone,
        email: coordonnees.email,
        location: coordonnees.ville || '',
        description: this.profilForm.value.description || '',
        cvId: this.cvData?.profile?.cvId || '',
      },

      theme: {
        id: this.cvData?.theme?.id || '',
        type: this.selectedCvModel?.style || 'classic',
        color: this.selectedCvModel?.color || '#000000',
        cvId: this.cvData?.theme?.cvId || '',
      },

      experiences: experiences.map((exp: any) => ({
        id: '',
        title: exp.poste,
        compagny: exp.entreprise,
        location: '',
        start_date: exp.dateDebut,
        end_date: exp.dateFin || 'Présent',
        description: exp.description || '',
        cvId: '',
      })),

      educations: educations.map((edu: any) => ({
        id: '',
        degree: edu.level,
        institution: edu.institution,
        location: '',
        start_date: edu.dateDebut,
        end_date: edu.dateFin,
        description: edu.description || '',
        cvId: '',
      })),

      skills: competences.map((comp: any) => ({
        id: '',
        name: comp.nom,
        cvId: '',
      })),

      languages: langues.map((lang: any) => ({
        id: '',
        name: lang.nom,
        level: lang.niveau,
        cvId: '',
      })),

      hobbies: this.selectedHobbies,
      createdAt: this.cvData?.createdAt || new Date(),
      updatedAt: new Date(),
    };
  }

  // ─── Save CV ─────────────────────────────────────────────────────────────────

  getGlobalStyles(): string {
    let css = '';
    for (const sheet of Array.from(document.styleSheets) as CSSStyleSheet[]) {
      try {
        if (sheet.cssRules) {
          for (const rule of Array.from(sheet.cssRules)) {
            css += rule.cssText + '\n';
          }
        }
      } catch (e) {
        // Ignore CORS stylesheets
      }
    }
    return css;
  }

  async saveCV(): Promise<void> {
    this.loading = true;
    this.downloadSuccess = false;

    try {
      const userId = await this.userService.getCurrentUserId();
      this.updateCvData();

      if (!this.cvData) return;

      const cvElement = document.getElementById('cv-preview-full');
      if (!cvElement) return;

      const html = `
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <style>${this.getGlobalStyles()}</style>
    </head>
    <body>${cvElement.innerHTML}</body>
    </html>`;

      const cvToSave: Cv = { ...this.cvData, userId };

      await this.cvService.createCv(cvToSave, html);

      this.downloadSuccess = true;
      this.clearState(); // ← CV enregistré → on purge le brouillon

      this.onClosePreview();
    } catch (error) {
      console.error('Erreur lors de la création du CV :', error);
      this.toastService.error(
        'Une erreur est survenue lors de la création du CV.',
        'Erreur',
        3000,
      );
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  // ─── Utils ───────────────────────────────────────────────────────────────────

  private generateFileName(extension: string): string {
    const name = this.cvData?.profile?.lastname
      ? this.cvData.profile.lastname.replace(/\s+/g, '_').toLowerCase()
      : 'cv';
    const date = new Date().toISOString().split('T')[0];
    return `${name}_${date}.${extension}`;
  }
}
