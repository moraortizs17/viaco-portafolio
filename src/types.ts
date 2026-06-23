export interface AITool {
  id: string;
  name: string;
  badge: string;
  prompt: string;
  response: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  prompt: string;
  url: string;
}
