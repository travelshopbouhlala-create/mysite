export interface RadioStation {
  id: string;
  name: string;
  url: string; // The stream URL
  readerName?: string;
}

export interface ResourceLink {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: 'book' | 'mic' | 'info' | 'star' | 'link';
}

export interface SectionData {
  id: string;
  title: string;
  description?: string;
  items: ResourceLink[];
}