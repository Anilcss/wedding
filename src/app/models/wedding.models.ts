export interface WeddingEvent {
  title: string;
  date: string;
  dateTime: string;
  time: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  description: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  position?: string;
}

export interface WeddingConfig {
  groomName: string;
  brideName: string;
  invitationText: string;
  weddingDateTime: string;
  reception: WeddingEvent;
  wedding: WeddingEvent;
  story: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  gallery: GalleryImage[];
  whatsappNumber: string;
  musicPath: string;
}
