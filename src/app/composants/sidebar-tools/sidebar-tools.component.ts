import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  route?: string;
  badge?: string | number;
  badgeType?: 'count' | 'new';
  isFeature?: boolean;
  featureSub?: string;
}

@Component({
  selector: 'app-sidebar-tools',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar-tools.component.html',
  styleUrls: ['./sidebar-tools.component.css'],
})
export class SidebarToolsComponent {
  collapsed = signal(false);

  constructor(private sanitizer: DomSanitizer) {}

  toolsNav: NavItem[] = [
    {
      id: 'traducteur',
      label: 'Traducteur',
      icon: 'globe',
      route: 'traductor',
      featureSub: 'FR · EN · ES · DE · AR',
      isFeature: true,
    },
    {
      id: 'simulateur',
      label: "Simulateur d'entretien",
      icon: 'mic',
      route: 'simulator',
      featureSub: 'Questions · Feedback IA',
      badge: 'Nouveau',
      badgeType: 'new',
      isFeature: true,
    },
  ];

  toggleCollapse() {
    this.collapsed.update((v) => !v);
  }

  getIcon(name: string): SafeHtml {
    const icons: Record<string, string> = {
      grid: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1.5" y="1.5" width="5" height="5" rx="1"/><rect x="9.5" y="1.5" width="5" height="5" rx="1"/><rect x="1.5" y="9.5" width="5" height="5" rx="1"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/></svg>`,
      'file-text': `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 1H3a1 1 0 00-1 1v12a1 1 0 001 1h10a1 1 0 001-1V5L9 1z"/><path d="M9 1v4h4M5 8h6M5 11h4"/></svg>`,
      user: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="5.5" r="2.5"/><path d="M2 14c0-3 2.5-5 6-5s6 2 6 5"/></svg>`,
      globe: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6.5"/><path d="M1.5 8h13M8 1.5c-2 2-3 4-3 6.5s1 4.5 3 6.5M8 1.5c2 2 3 4 3 6.5s-1 4.5-3 6.5"/></svg>`,
      mic: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5.5" y="1" width="5" height="8" rx="2.5"/><path d="M3 8c0 2.76 2.24 5 5 5s5-2.24 5-5M8 13v2M6 15h4"/></svg>`,
      layout: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><path d="M1.5 5.5h13M6.5 5.5v9"/></svg>`,
      'bar-chart': `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 13h12M4 13V7M8 13V4M12 13V9"/></svg>`,
      settings: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="2"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M3.05 12.95l1.41-1.41M11.54 4.46l1.41-1.41"/></svg>`,
    };
    return this.sanitizer.bypassSecurityTrustHtml(icons[name] ?? '');
  }
}
