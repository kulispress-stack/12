export interface Imam {
  id: number;
  name: string;
  title: string;
  description: string;
  descriptionTr?: string;
  period?: string;
  burialPlace?: string;
  burialPlaceTr?: string;
  image?: string;
  images?: string[];
  biography?: string;
  biographyTr?: string;
  wikipediaTitle?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
  date: string;
  snippet?: string;
}

export interface CulturalPlace {
  id: string;
  name: string;
  type: 'cemevi' | 'tomb' | 'mosque' | 'house';
  location: {
    lat: number;
    lng: number;
  };
  address: string;
}

export interface Quote {
  text: string;
  textTr?: string;
  author: string;
}

export interface Prayer {
  id: string;
  title: string;
  content: string;
  transliteration?: string;
  translation?: string;
}

export interface Hadith {
  id: string;
  text: string;
  textTr?: string;
  source: string;
  sourceTr?: string;
}
