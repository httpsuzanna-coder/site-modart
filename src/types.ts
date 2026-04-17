export type Season = 'Spring/Summer' | 'Fall/Winter' | 'Resort' | 'Pre-Fall' | 'Couture';

export interface AuthenticityInfo {
  labelImage: string;
  stitchingImage: string;
  liningImage: string;
  description: string;
  keyFeatures: string[];
}

export interface Show {
  id: string;
  brandId: string;
  brandName: string;
  designer: string;
  season: Season;
  year: number;
  location: string;
  date: string;
  coverImage: string;
  images: string[];
  videoUrl?: string;
  description: string;
  authenticity?: AuthenticityInfo;
}

export interface TimelineItem {
  year: number;
  title: string;
  description: string;
  image: string;
}

export interface Brand {
  id: string;
  name: string;
  description: string;
  logo: string;
  founded: number;
  headquarters: string;
  currentDesigner: string;
  timeline: TimelineItem[];
}
