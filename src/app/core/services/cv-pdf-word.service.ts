import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Injectable({
  providedIn: 'root',
})
export class CvPdfWordService {
  async downloadPDF(name: string) {
    const container = document.getElementById('cv-preview-full');
    if (!container) return;

    // 1️⃣ Geler le layout
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pages = Array.from(
      container.querySelectorAll('.cv-page-full')
    ) as HTMLElement[];

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];

      const canvas = await html2canvas(page, {
        scale: window.devicePixelRatio * 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: false,

        // 2️⃣ Clone propre du DOM
        onclone: (doc) => {
          const clonedPage = doc.querySelector('.cv-page-full') as HTMLElement;

          if (!clonedPage) return;

          // Forcer dimensions A4
          clonedPage.style.width = '210mm';
          clonedPage.style.height = '297mm';
          clonedPage.style.margin = '0';
          clonedPage.style.transform = 'none';
          clonedPage.style.boxShadow = 'none';

          // Supprimer animations/transitions
          const style = doc.createElement('style');
          style.innerHTML = `
          * {
            animation: none !important;
            transition: none !important;
            caret-color: transparent !important;
          }
        `;
          doc.head.appendChild(style);
        },
      });

      const imgData = canvas.toDataURL('image/png', 1.0);

      if (i > 0) pdf.addPage();

      pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
    }

    pdf.save(`CV-${name || 'resume'}.pdf`);
    document.body.style.overflow = originalOverflow;
  }
  // async downloadPDF(name: string) {
  //   const element = document.getElementById('cv-preview-full');
  //   if (!element) return;

  //   // Force affichage sans scroll
  //   const originalOverflow = document.body.style.overflow;
  //   document.body.style.overflow = 'hidden';

  //   const pdf = new jsPDF('p', 'mm', 'a4');
  //   const pages = element.querySelectorAll('.cv-page-full');

  //   for (let i = 0; i < pages.length; i++) {
  //     const page = pages[i] as HTMLElement;

  //     const canvas = await html2canvas(page, {
  //       scale: 2, // Qualité ++
  //       useCORS: true,
  //       backgroundColor: '#ffffff',
  //     });

  //     const imgData = canvas.toDataURL('image/png');

  //     const imgWidth = 210; // A4 width mm
  //     const imgHeight = (canvas.height * imgWidth) / canvas.width;

  //     if (i > 0) pdf.addPage();

  //     pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
  //   }

  //   pdf.save(`CV-${name || 'resume'}.pdf`);

  //   document.body.style.overflow = originalOverflow;
  // }
}
