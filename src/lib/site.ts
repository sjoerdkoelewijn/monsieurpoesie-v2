import data from '../../content/instellingen/index.json';

export interface MenuItem {
  label: string;
  pad: string;
}

export interface Seo {
  metaTitle: string;
  metaDescription: string;
  ogImage?: string;
}

export interface Instellingen {
  siteNaam: string;
  logo?: string;
  menu: MenuItem[];
  photoDim: number;
  scrimStrength: number;
  footerTekst?: string;
  standaardOgImage?: string;
  homeSeo: Seo;
}

export const instellingen = data as Instellingen;
