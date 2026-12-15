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
  readonly clients: ClientItem[] = [
    {
      name: 'RICHFLO Lift Services Ltd',
      logoUrl: 'assets/clients/43.png'
    },
    {
      name: 'Uganda Girl Guides Association',
      logoUrl: 'assets/clients/ugga.png'
    },
    {
      name: 'NHCC',
      subtitle: 'National Housing & Construction Company',
      logoUrl: 'assets/clients/hf.jpeg'
    },
    {
      name: 'UCI',
      subtitle: 'Uganda Cancer Institute',
      logoUrl: 'assets/clients/11.jpeg'
    },
    {
      name: 'Deliverance Church Makerere',
      logoUrl: 'assets/clients/23.png'
    },
    {
      name: 'Denri Africa',
      logoUrl: 'assets/clients/32.png'
    },
    {
      name: 'MUST',
      subtitle: 'Mbarara University of Science and Technology',
      logoUrl: 'assets/clients/ww.png'
    },
    {
      name: 'Le Wellness Centre Kigo',
      textLogo: 'Le Wellness'
    },
    {
      name: 'Igongo Cultural Centre',
      logoUrl: 'assets/clients/33.png'
    }
  ];
}
