export interface Post {
  _id: string;
  title: string;
  image: string;
  category: string;
  descriptionSummary: string;
  descriptionDetail: string;
  name: string;
  userPhotoURL: string;
  authorUsername?: string;
  timestamp: string;
  // Set by the server for the logged-in author.
  isMine: boolean;
}

export interface PostPage {
  posts: Post[];
  total: number;
}
