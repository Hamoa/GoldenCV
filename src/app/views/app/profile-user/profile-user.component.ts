import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../../composants/header/header.component';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../core/services/user.service';
import { HostListener } from '@angular/core';
import { Provider } from '../../../core/interfaces/user.interface';
import { CvService } from '../../../core/services/cv.service';
import { Cv } from '../../../core/interfaces/cv.interface';
import { ToastService } from '../../../core/services/toast.service';
import { LoaderComponent } from '../../../composants/loader-component/loader-component.component';

// interface CV {
//   id: string;
//   title: string;
//   description: string;
//   createdDate: Date;
//   updatedDate: Date;
//   template: {
//     name: string;
//     color: string;
//   };
//   status: 'draft' | 'published';
//   downloads: number;
// }
@Component({
  selector: 'app-profile-user',
  imports: [HeaderComponent, CommonModule, LoaderComponent],
  templateUrl: './profile-user.component.html',
  styleUrl: './profile-user.component.css',
})
export class ProfileUserComponent implements OnInit {
  // User Info
  id: string = '';
  userName: string = 'Jean Dupont';
  userEmail: string = 'jean.dupont@example.com';
  userAvatar: string = ''; // URL de l'image ou vide pour l'initiale
  joinedDate: Date = new Date('2023-03-15');

  // Stats
  totalCVs: number = 0;
  totalDownloads: number = 0;
  lastActivity: string = 'Aucune Activité';

  // CV List
  cvList: Cv[] = [];

  // UI State
  activeCVMenu: string | null = null;
  showDeleteModal: boolean = false;
  cvToDelete: Cv | null = null;
  isEditMode: boolean = false;

  loading: boolean = false;

  constructor(
    private router: Router,
    private userService: UserService,
    private cvService: CvService,
    private toastService: ToastService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.loadUserProfile().then(async () => {
      const stats = await this.userService.getUserStatistics(this.id);
      this.totalCVs = stats.cvCreatedCount;
      this.totalDownloads = stats.downloadCount;
      this.lastActivity = this.getRelativeTime(stats.lastActivity);
    });

    //this.loadCVList();
    //this.calculateStats();
  }

  // Load user profile data
  async loadUserProfile(): Promise<void> {
    const profile = await this.userService.getUserProfile();

    this.userName =
      profile.provider.toString() === 'local'
        ? [profile.first_name, profile.last_name].filter(Boolean).join(' ')
        : profile.full_name || 'No available name';
    this.userEmail = profile.email || this.userEmail;
    this.userAvatar = profile.avatar_url || this.userAvatar;
    this.joinedDate = profile.createdAt
      ? new Date(profile.createdAt)
      : this.joinedDate;
    this.id = profile.id || '';

    console.log('User info from service:', JSON.stringify(profile));

    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const user = JSON.parse(userInfo);
      if (!this.userName || this.userName === 'No available name') {
        this.userName =
          user.provider === 'local'
            ? [user.first_name, user.last_name].filter(Boolean).join(' ')
            : user.full_name || this.userName;
      }
      this.userEmail = this.userEmail || user.email || '';
      this.userAvatar = this.userAvatar || user.avatar_url || '';
      this.joinedDate =
        this.joinedDate ||
        (user.joinedDate ? new Date(user.joinedDate) : new Date());
    }

    console.log('Final userName:', this.userName);
    await this.loadListCV(this.id);
  }

  async loadListCV(id: string): Promise<void> {
    this.cvList = await this.cvService.getAllCVsByUserId(id);
    console.log('CV list loaded:', this.cvList);
  }

  // Load CV list from API or localStorage
  loadCVList(): void {
    //   // Exemple de données - à remplacer par un appel API
    //   const mockCVs: CV[] = [
    //     {
    //       id: '1',
    //       title: 'CV Développeur Full Stack',
    //       description:
    //         'CV optimisé pour les postes de développement web avec focus sur Angular et Node.js',
    //       createdDate: new Date('2024-01-15'),
    //       updatedDate: new Date('2024-11-20'),
    //       template: {
    //         name: 'Moderne',
    //         color: '#1976d2',
    //       },
    //       status: 'published',
    //       downloads: 12,
    //     },
    //     {
    //       id: '2',
    //       title: 'CV Designer UI/UX',
    //       description: 'Portfolio créatif avec mise en avant des projets design',
    //       createdDate: new Date('2024-02-20'),
    //       updatedDate: new Date('2024-11-25'),
    //       template: {
    //         name: 'Créatif',
    //         color: '#7b1fa2',
    //       },
    //       status: 'draft',
    //       downloads: 5,
    //     },
    //     {
    //       id: '3',
    //       title: 'CV Chef de Projet',
    //       description:
    //         "CV professionnel mettant en avant les compétences en gestion d'équipe",
    //       createdDate: new Date('2024-03-10'),
    //       updatedDate: new Date('2024-11-28'),
    //       template: {
    //         name: 'Professionnel',
    //         color: '#f57c00',
    //       },
    //       status: 'published',
    //       downloads: 8,
    //     },
    //   ];

    // Charger depuis localStorage ou API
    const savedCVs = localStorage.getItem('cvList');
    if (savedCVs) {
      this.cvList = JSON.parse(savedCVs).map((cv: any) => ({
        ...cv,
        createdDate: new Date(cv.createdDate),
        updatedDate: new Date(cv.updatedDate),
      }));
    } else {
      //this.cvList = mockCVs;
      this.saveCVList();
    }
  }

  // Save CV list to localStorage
  saveCVList(): void {
    localStorage.setItem('cvList', JSON.stringify(this.cvList));
  }

  // Calculate stats
  calculateStats(): void {
    this.totalCVs = this.cvList.length;
    // this.totalDownloads = this.cvList.reduce(
    //   (sum, cv) => sum + cv.downloads,
    //   0,
    // );

    if (this.cvList.length > 0) {
      // const latestCV = this.cvList.reduce((latest, cv) =>
      //   cv.updatedDate > latest.updatedDate ? cv : latest,
      // );
      // this.lastActivity = this.getRelativeTime(latestCV.updatedDate);
    } else {
      this.lastActivity = 'Aucune activité';
    }
  }

  // Get user initial
  getUserInitial(): string {
    if (this.userName) {
      return this.userName.charAt(0).toUpperCase();
    }
    return 'U';
  }

  // Get relative time
  getRelativeTime(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "À l'instant";
    if (diffMins < 60) return `il y a ${diffMins} min`;
    if (diffHours < 24) return `il y a ${diffHours}h`;
    if (diffDays < 7) return `il y a ${diffDays}j`;
    if (diffDays < 30) return `il y a ${Math.floor(diffDays / 7)} sem`;
    if (diffDays < 365) return `il y a ${Math.floor(diffDays / 30)} mois`;
    return `il y a ${Math.floor(diffDays / 365)} an`;
  }

  // Toggle edit mode
  toggleEditMode(): void {
    this.isEditMode = !this.isEditMode;
    if (this.isEditMode) {
      // Naviguer vers la page d'édition du profil
      this.router.navigate(['/profile/edit']);
    }
  }

  // Open avatar upload
  openAvatarUpload(): void {
    // Ouvrir un dialogue pour uploader une photo
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event: any) => {
          this.userAvatar = event.target.result;
          // Sauvegarder dans localStorage ou envoyer au serveur
          const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
          userInfo.avatar = this.userAvatar;
          localStorage.setItem('userInfo', JSON.stringify(userInfo));
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }

  // Create new CV
  createNewCV(): void {
    this.router.navigate(['/app/app/create-cv/choice-model']);
  }

  // Toggle CV menu
  toggleCVMenu(cvId: string): void {
    this.activeCVMenu = this.activeCVMenu === cvId ? null : cvId;
  }

  // View CV
  viewCV(cv: Cv): void {
    this.activeCVMenu = null;
    this.router.navigate(['/cv/view', cv.id]);
  }

  // Edit CV
  editCV(cv: Cv): void {
    this.activeCVMenu = null;
    this.router.navigate(['/cv/edit', cv.id]);
  }

  // Duplicate CV
  duplicateCV(cv: Cv): void {
    alert('Fonctionnalité : Duplication - En cours de développement');
    // this.activeCVMenu = null;

    // const duplicatedCV: Cv = {
    //   ...cv,
    //   id: this.generateId(),
    //   title: `${cv.title} (Copie)`,
    //   createdDate: new Date(),
    //   updatedDate: new Date(),
    //   status: 'draft',
    //   downloads: 0,
    // };

    // //this.cvList.unshift(duplicatedCV);
    // this.saveCVList();
    // this.calculateStats();

    // // Notification de succès
    // console.log('CV dupliqué avec succès');
  }

  // Download CV
  downloadCV(cv: Cv): void {
    alert('Fonctionnalité : Téléchargement - En cours de développement');
  }

  // Confirm delete CV
  confirmDeleteCV(cv: Cv): void {
    this.cvToDelete = cv;
    this.showDeleteModal = true;
    this.activeCVMenu = null;
  }

  // Delete CV
  async deleteCV(): Promise<void> {
    if (!this.cvToDelete) return;

    try {
      this.loading = true;
      this.showDeleteModal = false; // ← ferme le modal AVANT pour voir le loader

      const res = await this.cvService.deleteCV(
        this.cvToDelete.id,
        this.cvToDelete.file,
      );

      if (res.code === 200) {
        // ← retire le CV supprimé de la liste
        this.cvList = this.cvList.filter((cv) => cv.id !== this.cvToDelete!.id);

        this.saveCVList();
        this.calculateStats();
        this.toastService.success(res.message, 'Succès', 3000);
        this.cancelDelete();
      } else {
        this.showDeleteModal = true; // ← réouvre le modal si erreur
        this.toastService.error(res.message, 'Erreur', 3000);
      }
    } catch (error) {
      console.error(error);
      this.showDeleteModal = true;
    } finally {
      this.loading = false;
    }
  }

  // Cancel delete
  cancelDelete(): void {
    this.showDeleteModal = false;
    this.cvToDelete = null;
  }

  // Generate unique ID
  generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  downloadCv(url: string): void {
    if (!url) {
      alert('Fichier non disponible');
      return;
    }

    const fileName = url.split('/').pop() || 'mon-cv.pdf';

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur lors du téléchargement');
        }
        return response.blob();
      })
      .then((blob) => {
        const blobUrl = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = fileName;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(blobUrl);
      })
      .catch(() => {
        alert('Impossible de télécharger le CV');
      });
  }

  // Close menus when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (
      !target.closest('.cv-menu-btn') &&
      !target.closest('.cv-menu-dropdown')
    ) {
      this.activeCVMenu = null;
    }
  }
}
