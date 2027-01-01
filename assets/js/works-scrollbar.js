/**
 * works-scrollbar.js
 * 写真の横スクロールに合わせて、黄色いバーを動かす
 */

export class WorksScrollbar {
  // 要素を取得して、覚えておく
  constructor(root) {
    this.list = root.querySelector('.p-home-works-gallery-list');
    this.bar = root.querySelector('.p-home-works-gallery-bar');
    this.thumb = root.querySelector('.p-home-works-gallery-bar__thumb');
  }

  init() {
    if (!this.list || !this.bar || !this.thumb) return;
    this.list.addEventListener('scroll', () => this.update());
  }

  update() {
    // 進んだ割合を計算する
    const progress = this.list.scrollLeft / (this.list.scrollWidth - this.list.clientWidth);
    // 黄色バーを動かす距離
    const distance = progress * (this.bar.offsetWidth - this.thumb.offsetWidth);
    // 黄色バーを動かす
    this.thumb.style.transform = `translateX(${distance}px)`;
  }
}