// Exemple d'interface CVModel pour votre projet
export interface CVModel {
  id: string;
  name: string;
  title: string;
  color: string;
  style: 'classic';
  columns: 1;
  hasPhoto: boolean;
  photoUrl?: string;

  // Données utilisateur
  profile?: string;
  experiences?: Experience[];
  educations?: Education[];
  langues?: Langue[];
  contact?: Contact;
  hobbies?: string[];
}

export interface Experience {
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Education {
  degree: string;
  school: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface Langue {
  name: string;
  level: string;
}

export interface Contact {
  phone?: string;
  email?: string;
  address?: string;
  linkedin?: string;
  website?: string;
}

// Exemple de données de CVs classiques à ajouter dans votre liste
export const CLASSIC_CVS: CVModel[] = [
  {
    id: 'classic-blue',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#3b82f6',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-pink',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#ec4899',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-slate',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#1e293b',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-emerald',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#10b981',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-indigo',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#6366f1',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-amber',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#f59e0b',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-cyan',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#0891b2',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-rose',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#e11d48',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-violet',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#7c3aed',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-green',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#059669',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-red',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#dc2626',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-purple',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#8b5cf6',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-teal',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#0d9488',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-orange',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#f97316',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-blue2',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#2563eb',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-pink2',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#db2777',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-lime',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#65a30d',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-orange2',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#ea580c',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
  {
    id: 'classic-white',
    name: 'Jean Dupont',
    title: 'Développeur Full Stack',
    color: '#ffffff',
    style: 'classic',
    columns: 1,
    hasPhoto: false,
  },
];
