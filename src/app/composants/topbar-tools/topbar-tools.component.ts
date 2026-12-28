import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface Notification {
  icon: string;
  text: string;
  time: string;
  unread: boolean;
}

@Component({
  selector: 'app-topbar-tools',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topbar-tools.component.html',
  styleUrls: ['./topbar-tools.component.css'],
})
export class TopbarComponent {
  currentPage = signal('Tableau de bord');
  dropdownOpen = signal(false);
  notifCount = signal(3);
  collapsed = signal(false);

  notifications: Notification[] = [
    {
      icon: '✦',
      text: 'Votre CV a été analysé avec succès.',
      time: 'Il y a 5 min',
      unread: true,
    },
    {
      icon: '💬',
      text: 'Nouveau feedback sur votre simulation.',
      time: 'Il y a 1h',
      unread: true,
    },
    {
      icon: '📄',
      text: 'Modèle "Moderne" disponible.',
      time: 'Il y a 3h',
      unread: false,
    },
  ];

  toggleDropdown() {
    this.dropdownOpen.update((v) => !v);
  }

  toggleCollapse() {
    this.collapsed.update((v) => !v);
  }
}
