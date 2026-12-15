import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface ClientItem {
  name: string;
  subtitle?: string;
  logoUrl?: string;
  textLogo?: string;
}

@Component({
  selector: 'app-clients',
  imports: [CommonModule, RouterModule],
  templateUrl: './clients.html',
  styleUrl: './clients.scss'
})
export class ClientsComponent {
  imageLoadedMap: { [url: string]: boolean } = {};

  readonly clients: ClientItem[] = [
    {
      name: 'RICHFLO Lift Services Ltd',
      logoUrl: 'assets/clients/43.webp'
    },
    {
      name: 'Uganda Girl Guides Association',
      logoUrl: 'assets/clients/ugga.webp'
    },
    {
      name: 'NHCC',
      subtitle: 'National Housing & Construction Company',
      logoUrl: 'assets/clients/hf.webp'
    },
    {
      name: 'UCI',
      subtitle: 'Uganda Cancer Institute',
      logoUrl: 'assets/clients/11.webp'
    },
    {
      name: 'Deliverance Church Makerere',
      logoUrl: 'assets/clients/23.webp'
    },
    {
      name: 'Denri Africa',
      logoUrl: 'assets/clients/32.webp'
    },
    {
      name: 'MUST',
      subtitle: 'Mbarara University of Science and Technology',
      logoUrl: 'assets/clients/ww.webp'
    },
    {
      name: 'Le Wellness Centre Kigo',
      textLogo: 'Le Wellness'
    },
    {
      name: 'Igongo Cultural Centre',
      logoUrl: 'assets/clients/33.webp'
    }
  ];

  getThumbUrl(logoUrl: string): string {
    return logoUrl.replace(/\.webp$/i, '-thumb.webp');
  }

  onImageLoad(url: string): void {
    this.imageLoadedMap[url] = true;
  }
}
