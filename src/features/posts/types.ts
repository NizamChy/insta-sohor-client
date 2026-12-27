export interface Post {
  _id: string;
  text: string;
  // Empty when the post has no photo.
  image: string;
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
