import { Card } from './card';

export class Hand {
  cards: Card[] = [];

  constructor(cards?: Card[]) {
    if (cards) this.cards = cards;
  }

  addCard(card: Card): void {
    this.cards.push(card);
  }
}
