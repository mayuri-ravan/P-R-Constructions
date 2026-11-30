import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Language = 'en' | 'mr';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  language: Language = 'en';
  menuOpen = false;
  area = 1000;
  rate = 1800;
  readonly phoneNumber = '919343856250'; // Replace with the contractor's WhatsApp number, country code included.
  readonly displayPhone = '+91 9343856250'; // Replace with the contractor's phone number.

 // Calculate estimated construction cost
get estimate(): number {
  const constructionArea = Math.max(0, Number(this.area) || 0);
  const constructionRate = Math.max(0, Number(this.rate) || 0);

  return constructionArea * constructionRate;
}

 // Format estimate in Indian currency
get currencyEstimate(): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(this.estimate);
}

// Get selected construction type
get constructionType(): string {
  switch (Number(this.rate)) {
    case 450:
      return 'Labour Only (Without Material)';

    case 1400:
      return 'Material + Labour (Load Bearing, Without RCC)';

    case 1800:
      return 'Material + Labour (Complete RCC)';

    default:
      return 'Custom Construction';
  }
}


  toggleLanguage(): void {
    this.language = this.language === 'en' ? 'mr' : 'en';
  }

  whatsappUrl(message = 'Hello, I would like to enquire about construction services.'): string {
    return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(message)}`;
  }

 // WhatsApp enquiry
sendEstimate(): void {

  if (!this.area || Number(this.area) <= 0) {
    alert('Please enter a valid construction area.');
    return;
  }

  const constructionArea = Number(this.area);
  const constructionRate = Number(this.rate);
  const totalEstimate = this.estimate;

  const formattedTotal = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(totalEstimate);

  const message = `
Hello, I would like to enquire about house construction.

Construction Area: ${constructionArea} sq. ft.

Construction Type: ${this.constructionType}

Rate: ₹${constructionRate} / sq. ft.

Estimated Total Amount: ${formattedTotal}

Please contact me to discuss further details.

Thank you.
  `.trim();

  window.open(
    this.whatsappUrl(message),
    '_blank',
    'noopener'
  );
}
  closeMenu(): void {
    this.menuOpen = false;
  }
}
