import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Contact, CVModel, Education, Experience, Langue } from '../cv_data';
import { CommonModule } from '@angular/common';
import { CvPdfWordService } from '../../../../../core/services/cv-pdf-word.service';
import { HttpClient } from '@angular/common/http';
import { ModalPreviewComponentComponent } from '../../../../../composants/modal-preview-component/modal-preview-component.component';

@Component({
  selector: 'app-cv-classic-model-preview',
  imports: [CommonModule, ModalPreviewComponentComponent],
  templateUrl: './cv-classic-model-preview.component.html',
  styleUrls: ['./cv-classic-model-preview.component.css'],
})
export class CvClassicModelPreviewComponent implements OnInit, OnChanges {
  @Input() isOpen = false;
  @Input() isDemo = false;
  @Input() cv: any;
  @Input() selectedColor: string = '';
  @Input() typeDownload: string = '';
  @Input() routeName: string = '';
  @Input() action: string = '';
  @Output() close = new EventEmitter<void>();
  @Output() use = new EventEmitter<void>();
  @Output() download = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();

  pages: any[] = [];

  private readonly WEIGHTS = {
    header: 120,
    profile: 130,
    sectionTitle: 45,
    experienceItem: 100,
    educationItem: 80,
    skillItem: 7,
    languageItem: 14,
    hobbyItem: 14,
    contactSection: 160,
    twoColumnsBase: 50,
  };

  private readonly PAGE_CAPACITY = 950;

  constructor(
    private cvs: CvPdfWordService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.generatePages();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const cvChanged = changes['cv'];
    const isOpenChanged = changes['isOpen'];
    const colorChanged = changes['selectedColor'];

    const shouldRegenerate =
      (cvChanged && !cvChanged.firstChange) ||
      (isOpenChanged && isOpenChanged.currentValue === true) ||
      (colorChanged && !colorChanged.firstChange);

    if (shouldRegenerate && this.isOpen) {
      this.generatePages();
    }
  }

  closeModal(): void {
    this.close.emit();
  }

  useCV(): void {
    this.use.emit();
  }

  saveCv(): void {
    this.save.emit();
  }

  hexToRgba(hex: string, alpha: number): string {
    if (!hex) return `rgba(59, 130, 246, ${alpha})`;
    hex = hex.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // ─── Getters normalisés Cv → template ────────────────────────────────────────
  // Accepte aussi bien CVModel que Cv grâce aux fallbacks sur les deux noms.

  getExperiences(): any[] {
    const exps = this.cv?.experiences;
    if (!Array.isArray(exps) || exps.length === 0) {
      return [
        {
          position: 'Développeur Full Stack Senior',
          company: 'Tech Company',
          startDate: 'Jan 2020',
          endDate: 'Présent',
          description: [
            "Développement d'applications web avec Angular et Node.js",
            'Architecture et optimisation de bases de données',
            "Gestion d'équipe de 5 développeurs",
          ],
        },
      ];
    }
    return exps.map((exp: any) => ({
      position: exp.position || exp.title || '',
      company: exp.company || exp.compagny || '',
      startDate: exp.startDate || exp.start_date || '',
      endDate: exp.endDate || exp.end_date || 'Présent',
      description: Array.isArray(exp.description)
        ? exp.description
        : exp.description
          ? [exp.description]
          : [],
    }));
  }

  getEducation(): any[] {
    const edus = this.cv?.educations || this.cv?.education;
    if (!Array.isArray(edus) || edus.length === 0) {
      return [
        {
          degree: 'Master en Informatique',
          school: 'Université de Paris',
          startDate: '2016',
          endDate: '2018',
          description: 'Spécialisation en développement web et mobile',
        },
      ];
    }
    return edus.map((edu: any) => ({
      degree: edu.degree || '',
      school: edu.school || edu.institution || '',
      startDate: edu.startDate || edu.start_date || '',
      endDate: edu.endDate || edu.end_date || '',
      description: edu.description || '',
    }));
  }

  getSkills(): string[] {
    const skills = this.cv?.skills;
    if (!Array.isArray(skills) || skills.length === 0) {
      return Array(6).fill('Flutter');
    }
    // skills peut être string[] ou { id, name, cvId }[]
    return skills.map((s: any) => (typeof s === 'string' ? s : s.name || ''));
  }

  getLanguage(): any[] {
    const langs = this.cv?.languages;
    if (!Array.isArray(langs) || langs.length === 0) {
      return [
        { name: 'Français', level: 'Natif' },
        { name: 'Anglais', level: 'Courant' },
      ];
    }
    return langs.map((l: any) => ({
      name: l.name || l.nom || '',
      level: l.level || l.niveau || '',
    }));
  }

  getContact(): any {
    // Cv stocke le contact dans profile, CVModel dans contact
    const profile = this.cv?.profile;
    const contact = this.cv?.contact;
    return {
      phone: contact?.phone || profile?.phone || '',
      email: contact?.email || profile?.email || '',
      address: contact?.address || profile?.adress || '',
      linkedin: contact?.linkedin || profile?.linkedin || '',
    };
  }

  getHobbies(): string[] {
    const h = this.cv?.hobbies;
    if (!Array.isArray(h) || h.length === 0) {
      return ['Lecture', 'Voyages', 'Photographie'];
    }
    return h.map((item: any) =>
      typeof item === 'string' ? item : item.name || '',
    );
  }

  // ─── Génération des pages ────────────────────────────────────────────────────

  private generatePages(): void {
    this.pages = [];

    const experiences = [...this.getExperiences()];
    const skills = [...this.getSkills()];
    const education = [...this.getEducation()];
    const languages = [...this.getLanguage()];
    const hobbies = [...this.getHobbies()];

    let currentPage: any = {
      header: true,
      profile: true,
      experiences: [],
      education: [],
      skills: [],
      languages: [],
      hobbies: [],
      contact: false,
    };

    let currentWeight = this.WEIGHTS.header + this.WEIGHTS.profile;
    let expAdded = false;
    let skillAdded = false;
    let eduAdded = false;
    let langAdded = false;
    let contactAdded = false;
    let hobbyAdded = false;

    const startNewPage = () => {
      this.pages.push({ ...currentPage });
      currentPage = {
        header: false,
        profile: false,
        experiences: [],
        education: [],
        skills: [],
        languages: [],
        hobbies: [],
        contact: false,
      };
      currentWeight = 0;
      expAdded =
        skillAdded =
        eduAdded =
        langAdded =
        contactAdded =
        hobbyAdded =
          false;
    };

    // 1. EXPÉRIENCES
    while (experiences.length > 0) {
      const titleWeight = !expAdded ? this.WEIGHTS.sectionTitle : 0;
      const itemWeight = this.WEIGHTS.experienceItem;
      if (currentWeight + titleWeight + itemWeight <= this.PAGE_CAPACITY) {
        currentPage.experiences.push(experiences.shift());
        currentWeight += titleWeight + itemWeight;
        expAdded = true;
      } else {
        if (currentPage.experiences.length > 0) startNewPage();
        else break;
      }
    }

    // 2. COMPÉTENCES
    while (skills.length > 0) {
      const titleWeight = !skillAdded ? this.WEIGHTS.sectionTitle : 0;
      const itemWeight = this.WEIGHTS.skillItem;
      if (currentWeight + titleWeight + itemWeight <= this.PAGE_CAPACITY) {
        currentPage.skills.push(skills.shift());
        currentWeight += titleWeight + itemWeight;
        skillAdded = true;
      } else {
        if (currentPage.skills.length > 0) startNewPage();
        else break;
      }
    }

    // 3. ÉDUCATION
    while (education.length > 0) {
      const titleWeight = !eduAdded ? this.WEIGHTS.sectionTitle : 0;
      const itemWeight = this.WEIGHTS.educationItem;
      if (currentWeight + titleWeight + itemWeight <= this.PAGE_CAPACITY) {
        currentPage.education.push(education.shift());
        currentWeight += titleWeight + itemWeight;
        eduAdded = true;
      } else {
        if (currentPage.education.length > 0) startNewPage();
        else break;
      }
    }

    // 4. DEUX COLONNES (Langues, Contact, Loisirs)
    const twoColumnsWeight = this.WEIGHTS.twoColumnsBase;

    // LANGUES
    while (languages.length > 0) {
      const titleWeight = !langAdded ? this.WEIGHTS.sectionTitle : 0;
      const itemWeight = this.WEIGHTS.languageItem;
      const baseWeight =
        !langAdded && !contactAdded && !hobbyAdded ? twoColumnsWeight : 0;

      if (
        currentWeight + baseWeight + titleWeight + itemWeight <=
        this.PAGE_CAPACITY
      ) {
        currentPage.languages.push(languages.shift());
        currentWeight += baseWeight + titleWeight + itemWeight;
        langAdded = true;
      } else {
        // Toujours démarrer une nouvelle page — ne pas bloquer sur length > 0
        startNewPage();
      }
    }

    // CONTACT
    if (!contactAdded) {
      const titleWeight = this.WEIGHTS.sectionTitle;
      const baseWeight = !langAdded && !hobbyAdded ? twoColumnsWeight : 0;

      if (
        currentWeight +
          baseWeight +
          titleWeight +
          this.WEIGHTS.contactSection <=
        this.PAGE_CAPACITY
      ) {
        currentPage.contact = true;
        currentWeight += baseWeight + titleWeight + this.WEIGHTS.contactSection;
        contactAdded = true;
      } else {
        startNewPage();
        currentPage.contact = true;
        currentWeight +=
          twoColumnsWeight + titleWeight + this.WEIGHTS.contactSection;
        contactAdded = true;
      }
    }

    // LOISIRS — correction : toujours startNewPage() si ça ne rentre pas
    while (hobbies.length > 0) {
      const titleWeight = !hobbyAdded ? this.WEIGHTS.sectionTitle : 0;
      const itemWeight = this.WEIGHTS.hobbyItem;
      const baseWeight = !langAdded && !contactAdded ? twoColumnsWeight : 0;

      if (
        currentWeight + baseWeight + titleWeight + itemWeight <=
        this.PAGE_CAPACITY
      ) {
        currentPage.hobbies.push(hobbies.shift());
        currentWeight += baseWeight + titleWeight + itemWeight;
        hobbyAdded = true;
      } else {
        // Fix : on démarre une nouvelle page sans vérifier hobbies.length
        // (qui est toujours 0 au premier essai, causant un break prématuré)
        startNewPage();
      }
    }

    // Ajouter la dernière page si elle a du contenu
    if (this.hasContent(currentPage)) {
      this.pages.push(currentPage);
    }

    // Garantir au moins une page
    if (this.pages.length === 0) {
      this.pages.push({
        header: true,
        profile: true,
        experiences: [],
        education: [],
        skills: [],
        languages: [],
        hobbies: [],
        contact: true,
      });
    }
  }

  private hasContent(page: any): boolean {
    return (
      page.header ||
      page.profile ||
      page.experiences.length > 0 ||
      page.education.length > 0 ||
      page.skills.length > 0 ||
      page.languages.length > 0 ||
      page.hobbies.length > 0 ||
      page.contact
    );
  }

  // ─── Page getters ────────────────────────────────────────────────────────────

  getPageExperiences(page: any): any[] {
    return page.experiences || [];
  }
  getPageEducation(page: any): any[] {
    return page.education || [];
  }
  getPageSkills(page: any): string[] {
    return page.skills || [];
  }
  getPageLanguages(page: any): any[] {
    return page.languages || [];
  }
  getPageHobbies(page: any): string[] {
    return page.hobbies || [];
  }

  hasSection(page: any, section: string): boolean {
    if (section === 'contact') return page.contact === true;
    if (section === 'profile') return page.profile === true;
    if (section === 'header') return page.header === true;
    return page[section] && page[section].length > 0;
  }

  // ─── PDF ─────────────────────────────────────────────────────────────────────

  async downloadPDF(): Promise<void> {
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

    this.http
      .post(
        'http://localhost:8080/v1/cv/printPdf',
        { html },
        { responseType: 'blob' },
      )
      .subscribe((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cv.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      });
  }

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

  async useCVF(): Promise<void> {
    if (this.typeDownload === 'pdf') {
      await this.downloadPDF();
    } else if (this.typeDownload === 'word') {
      // Logique pour Word
    } else {
      this.use.emit();
    }
  }
}
