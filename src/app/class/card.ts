import { Suit } from './suit.enum';

export class Card {
  face: string;
  value: number;
  suit: Suit;

  constructor(face: string, value: number, suit: Suit) {
    this.face = face;
    this.value = value;
    this.suit = suit;
  }
}
