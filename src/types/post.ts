export interface Post {
  id:     number   // unique post ID  (1–100)
  userId: number   // which user authored the post
  title:  string
  body:   string
}

// Used when we only need a subset of the post (e.g. the list page)
export type PostSummary = Pick<Post, 'id' | 'title' | 'body'>