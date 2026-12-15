import { jsPDF } from 'jspdf';
import type { InvitationPage, WeddingDetails, WeddingEventItem, VenueItem } from '../types/wedding';

function loadImageAsDataUrl(url: string): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      resolve({
        dataUrl: canvas.toDataURL('image/jpeg', 0.88),
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
}

export async function downloadRoyalInvitationPdf(params: {
  pages: InvitationPage[];
  details: WeddingDetails;
  events: WeddingEventItem[];
  venues: VenueItem[];
}) {
  const { pages, details, events, venues } = params;
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Embed every authentic physical invitation page first
  for (let i = 0; i < pages.length; i++) {
    if (i > 0) doc.addPage();
    doc.setFillColor(255, 249, 239); // Ivory #FFF9EF
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Antique gold border frame
    doc.setDrawColor(197, 164, 109);
    doc.setLineWidth(0.8);
    doc.rect(8, 8, pageWidth - 16, pageHeight - 16);
    doc.setLineWidth(0.3);
    doc.rect(10.5, 10.5, pageWidth - 21, pageHeight - 21);

    try {
      const imgData = await loadImageAsDataUrl(pages[i].imageUrl);
      const maxW = pageWidth - 28;
      const maxH = pageHeight - 36;
      const ratio = Math.min(maxW / imgData.width, maxH / imgData.height);
      const drawW = imgData.width * ratio;
      const drawH = imgData.height * ratio;
      const x = (pageWidth - drawW) / 2;
      const y = (pageHeight - drawH) / 2 - 4;
      doc.addImage(imgData.dataUrl, 'JPEG', x, y, drawW, drawH);
    } catch {
      doc.setTextColor(100, 30, 50);
      doc.setFontSize(16);
      doc.text(pages[i].titleEnglish, pageWidth / 2, pageHeight / 2, { align: 'center' });
    }

    doc.setTextColor(100, 30, 50);
    doc.setFontSize(10);
    doc.text(
      `Parth Weds Vidhi  |  Page ${i + 1} of ${pages.length}  |  ${pages[i].titleEnglish}`,
      pageWidth / 2,
      pageHeight - 12,
      { align: 'center' }
    );
  }

  // Add a crisp English Reference & Venue Schedule Summary Page
  doc.addPage();
  doc.setFillColor(255, 249, 239);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  doc.setDrawColor(197, 164, 109);
  doc.setLineWidth(0.8);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  doc.setTextColor(100, 30, 50);
  doc.setFontSize(22);
  doc.text(`${details.groom} WEDS ${details.bride}`, pageWidth / 2, 24, { align: 'center' });

  doc.setTextColor(73, 48, 45);
  doc.setFontSize(11);
  doc.text(`${details.weddingDate}  •  "${details.tagline}"`, pageWidth / 2, 32, { align: 'center' });

  doc.setDrawColor(197, 164, 109);
  doc.line(35, 37, pageWidth - 35, 37);

  doc.setTextColor(100, 30, 50);
  doc.setFontSize(13);
  doc.text('Ceremony Schedule (27 - 28 January 2027)', 18, 46);

  let yPos = 54;
  doc.setFontSize(10);
  events.forEach((ev) => {
    doc.setTextColor(100, 30, 50);
    doc.text(`• ${ev.english_title}`, 20, yPos);
    doc.setTextColor(73, 48, 45);
    doc.text(`${ev.date_english}  |  ${ev.time_english}  |  ${ev.venue_english}`, 74, yPos);
    yPos += 8;
  });

  yPos += 4;
  doc.setTextColor(100, 30, 50);
  doc.setFontSize(13);
  doc.text('Wedding Venues & Reception (29 January 2027)', 18, yPos);
  yPos += 8;

  doc.setFontSize(10);
  venues.forEach((v) => {
    doc.setTextColor(100, 30, 50);
    doc.text(`• ${v.name_english}:`, 20, yPos);
    doc.setTextColor(73, 48, 45);
    doc.text(v.address_english, 74, yPos);
    yPos += 8;
  });

  doc.setTextColor(73, 48, 45);
  doc.text('• Reception & Bhojan Samarambh: Friday, 29 January 2027, 7:00 PM Onwards at Bandhan Party Plot, Sihor.', 20, yPos);
  yPos += 12;

  doc.setTextColor(140, 105, 55);
  doc.setFontSize(9.5);
  doc.text(`Hosted by Samagra Rajyaguru Parivar  •  ${details.projectUrl}`, pageWidth / 2, pageHeight - 14, {
    align: 'center',
  });

  doc.save('Parth-Weds-Vidhi-Royal-Invitation.pdf');
}
