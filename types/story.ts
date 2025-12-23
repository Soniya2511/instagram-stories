export interface User {
  id: string;
  username: string;
  avatar: string;
}

export interface Story {
  id: string;
  user: User;
  mediaUrl: string;
  type: "image" | "video";
  timestamp: string;
  viewers: string[];
}
