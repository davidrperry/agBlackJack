import { Hand } from './hand';
import { Card } from './card';

export class Dealer {
  hand: Hand;
  faceDown: Card | null = null;
  showFace = false;

  constructor() {
    this.hand = new Hand();
  }

  setFaceDown(card: Card): void {
    this.faceDown = card;
  }

  revealFace(): void {
    this.showFace = true;
  }
}
