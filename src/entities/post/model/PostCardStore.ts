import { makeAutoObservable } from 'mobx';

import type { Post } from './types';

export class PostCardStore {
  isExpanded = false;
  isLiked: boolean;
  likesCount: number;

  constructor(post: Post) {
    this.isLiked = post.isLiked;
    this.likesCount = post.likesCount;

    makeAutoObservable(this, {}, { autoBind: true });
  }

  expand() {
    this.isExpanded = true;
  }

  toggleLike() {
    const nextIsLiked = !this.isLiked;

    this.isLiked = nextIsLiked;
    this.likesCount += nextIsLiked ? 1 : -1;
  }
}
