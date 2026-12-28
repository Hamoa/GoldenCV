import { Component, signal, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CvService } from '../../../../core/services/cv.service';

interface Language {
  code: string;
  name: string;
  flag: string;
}

interface Option {
  label: string;
  checked: boolean;
}

@Component({
  selector: 'app-traductor',
  imports: [FormsModule, CommonModule],
  templateUrl: './traductor.component.html',
  styleUrl: './traductor.component.css',
})
export class TraductorComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  uploadedFile = signal<File | null>(null);
  targetLang = signal('');
  isTranslating = signal(false);
  errorMsg = signal('');

  languages: Language[] = [
    { code: 'en', name: 'Anglais', flag: '🇬🇧' },
    { code: 'es', name: 'Espagnol', flag: '🇪🇸' },
    { code: 'de', name: 'Allemand', flag: '🇩🇪' },
    { code: 'ar', name: 'Arabe', flag: '🇸🇦' },
    { code: 'pt', name: 'Portugais', flag: '🇧🇷' },
  ];

  options: Option[] = [
    { label: 'Conserver la mise en page', checked: true },
    { label: 'Adapter les formules culturelles', checked: true },
    { label: 'Traduire les titres de section', checked: true },
    { label: 'Générer un fichier PDF', checked: false },
  ];

  constructor(private cvService: CvService) {}

  /* ── File ── */
  triggerUpload(): void {
    this.fileInput.nativeElement.click();
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) this.uploadedFile.set(input.files[0]);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];
    if (file) this.uploadedFile.set(file);
  }

  getFileSize(): string {
    const f = this.uploadedFile();
    if (!f) return '';
    const kb = f.size / 1024;
    return kb > 1024 ? `${(kb / 1024).toFixed(1)} Mo` : `${Math.round(kb)} Ko`;
  }

  /* ── Language ── */
  setLang(code: string): void {
    this.targetLang.set(code);
    this.errorMsg.set('');
  }

  getLangName(code: string): string {
    return this.languages.find((l) => l.code === code)?.name ?? '';
  }

  canTranslate(): boolean {
    return (
      !!this.uploadedFile() && !!this.targetLang() && !this.isTranslating()
    );
  }

  /* ── Translate: send file + lang, receive blob, trigger download ── */
  async translate(): Promise<void> {
    const file = this.uploadedFile();
    const lang = this.targetLang();

    if (!file || !lang) return;

    this.errorMsg.set('');

    try {
      const res = await this.cvService.uploadAndtranslateCv(file);

      // 🔥 adapte selon la structure réelle de ton API
      if (!res || !res.data) {
        throw new Error('Réponse invalide du serveur');
      }
      const translatedBlob = new Blob([res.data], { type: 'application/pdf' });
      this.downloadBlob(translatedBlob, file.name);

      this.isTranslating.set(true);
    } catch (err: any) {
      console.error('Erreur traduction:', err);

      this.errorMsg.set(
        err?.error?.message ||
          err?.message ||
          'Une erreur est survenue lors de la traduction',
      );

      this.isTranslating.set(false);
    } finally {
      this.isTranslating.set(false);
    }
  }

  private downloadBlob(blob: Blob, originalName: string): void {
    const ext = originalName.split('.').pop() ?? 'pdf';
    const baseName = originalName.replace(/\.[^.]+$/, '');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseName}_${this.targetLang()}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
