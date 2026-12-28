import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  signal,
  ViewChild,
  OnDestroy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-simulator',
  imports: [FormsModule, CommonModule],
  templateUrl: './simulator.component.html',
  styleUrl: './simulator.component.css',
})
export class SimulatorComponent implements OnDestroy {
  // ─── Template ref ───────────────────────────────────────────────────
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  // ─── Step & navigation ──────────────────────────────────────────────
  currentStep = signal(1);

  // ─── CV upload ──────────────────────────────────────────────────────
  uploadedFile = signal<File | null>(null);

  // ─── Mode (text | audio) ────────────────────────────────────────────
  selectedMode = signal<'text' | 'audio'>('text');

  // ─── Interview settings ─────────────────────────────────────────────
  interviewType = signal<'technique' | 'rh' | 'mixte'>('mixte');
  difficulty = signal<'junior' | 'mid' | 'senior'>('mid');
  jobTitle = '';
  sector = '';
  questionCount = 7;

  // ─── Simulation (text mode) ─────────────────────────────────────────
  currentQuestion = signal(0);
  currentAnswer = '';

  questions: string[] = [
    'Parlez-moi de vous et de votre parcours professionnel.',
    'Quelle est votre plus grande réussite technique à ce jour ?',
    "Comment gérez-vous les conflits au sein d'une équipe ?",
    'Décrivez un projet complexe que vous avez mené de A à Z.',
    'Où vous voyez-vous dans 3 ans ?',
    'Quelle est votre méthode pour apprendre une nouvelle technologie ?',
    'Pourquoi souhaitez-vous rejoindre notre entreprise ?',
  ];

  // ─── Audio mode state ────────────────────────────────────────────────
  showAudioOverlay = signal(false);
  micMuted = signal(false);
  volumeMuted = signal(false);

  private audioSeconds = 0;
  private audioInterval: ReturnType<typeof setInterval> | null = null;
  readonly AUDIO_MAX_SECONDS = 900; // 15 min

  // ─── Formatted audio timer ───────────────────────────────────────────
  audioTimerDisplay = signal('0:00');

  // ════════════════════════════════════════════════════════════════════
  //  CV Upload
  // ════════════════════════════════════════════════════════════════════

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

  // ════════════════════════════════════════════════════════════════════
  //  Step navigation
  // ════════════════════════════════════════════════════════════════════

  nextStep(): void {
    this.currentStep.update((v) => Math.min(v + 1, 3));
  }

  prevStep(): void {
    this.currentStep.update((v) => Math.max(v - 1, 1));
  }

  // ════════════════════════════════════════════════════════════════════
  //  Mode selector
  // ════════════════════════════════════════════════════════════════════

  setMode(mode: 'text' | 'audio'): void {
    this.selectedMode.set(mode);
  }

  // ════════════════════════════════════════════════════════════════════
  //  Interview settings
  // ════════════════════════════════════════════════════════════════════

  setType(t: 'technique' | 'rh' | 'mixte'): void {
    this.interviewType.set(t);
  }

  setDifficulty(d: 'junior' | 'mid' | 'senior'): void {
    this.difficulty.set(d);
  }

  // ════════════════════════════════════════════════════════════════════
  //  Launch simulation
  // ════════════════════════════════════════════════════════════════════

  launchSimulation(): void {
    if (this.selectedMode() === 'audio') {
      this.startAudio();
    } else {
      this.currentStep.set(3);
      this.currentQuestion.set(0);
      this.currentAnswer = '';
    }
  }

  // ════════════════════════════════════════════════════════════════════
  //  Audio mode
  // ════════════════════════════════════════════════════════════════════

  startAudio(): void {
    this.audioSeconds = 0;
    this.micMuted.set(false);
    this.volumeMuted.set(false);
    this.updateTimer();
    this.showAudioOverlay.set(true);

    this.audioInterval = setInterval(() => {
      this.audioSeconds++;
      this.updateTimer();

      if (this.audioSeconds >= this.AUDIO_MAX_SECONDS) {
        this.endAudio();
      }
    }, 1000);
  }

  endAudio(): void {
    this.stopTimer();
    this.showAudioOverlay.set(false);
    // Move to text simulation step after audio session
    this.currentStep.set(3);
    this.currentQuestion.set(0);
    this.currentAnswer = '';
  }

  toggleMic(): void {
    this.micMuted.update((v) => !v);
  }

  toggleVolume(): void {
    this.volumeMuted.update((v) => !v);
  }

  formatAudioTime(): string {
    return this.audioTimerDisplay();
  }

  private updateTimer(): void {
    const m = Math.floor(this.audioSeconds / 60);
    const s = this.audioSeconds % 60;
    this.audioTimerDisplay.set(`${m}:${s < 10 ? '0' : ''}${s}`);
  }

  private stopTimer(): void {
    if (this.audioInterval !== null) {
      clearInterval(this.audioInterval);
      this.audioInterval = null;
    }
  }

  // ════════════════════════════════════════════════════════════════════
  //  Text simulation navigation
  // ════════════════════════════════════════════════════════════════════

  nextQuestion(): void {
    if (this.currentQuestion() < this.questions.length - 1) {
      this.currentAnswer = '';
      this.currentQuestion.update((v) => v + 1);
    }
  }

  prevQuestion(): void {
    if (this.currentQuestion() > 0) {
      this.currentAnswer = '';
      this.currentQuestion.update((v) => v - 1);
    }
  }

  // ════════════════════════════════════════════════════════════════════
  //  Lifecycle
  // ════════════════════════════════════════════════════════════════════

  ngOnDestroy(): void {
    this.stopTimer();
  }
}
