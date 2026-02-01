import { Injectable } from '@angular/core';
import { Player } from '../class/player';
import { Dealer } from '../class/dealer';
import { Card } from '../class/card';
import { Suit } from '../class/suit.enum';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private players: Player[] = [];
  private dealer!: Dealer;
  private numberOfDecks: number = 0;
  private cards: Card[] = [];
  private cardsUntilShuffle: number = 0;
  private cardsUsed: number = 0;
  public isInitialised: boolean = false;

  constructor() { }

  initialiseGame(players: Player[], dealer: Dealer, numberOfDecks: number): void {
    this.players = players;
    this.dealer = dealer;
    this.numberOfDecks = numberOfDecks;
    this.cards = [];

    for (let i = 0; i < numberOfDecks; i++) {
      this.cards.push(...this.createDeck());
    }

    this.shuffle();
    this.isInitialised = true;
  }

  private createDeck(): Card[] {
    const deck: Card[] = [];
    const faces = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const values = [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 11];
    const suits = [Suit.Clubs, Suit.Spades, Suit.Hearts, Suit.Diamonds];

    for (const suit of suits) {
      for (let i = 0; i < faces.length; i++) {
        deck.push(new Card(faces[i], values[i], suit));
      }
    }

    return deck;
  }

  private shuffle(): void {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[randomIndex]] = [this.cards[randomIndex], this.cards[i]];
    }

    const minCards = Math.floor(this.cards.length * 0.25);
    const maxCards = this.cards.length;
    this.cardsUntilShuffle = Math.floor(Math.random() * (maxCards - minCards + 1)) + minCards;
  }

  public deal(): void {
    // First round: give each player a card
    for (const player of this.players) {
      const card = this.cards.shift();
      if (card) {
        player.hand.addCard(card);
        this.cards.push(card);
        this.cardsUsed++;
      }
    }

    // Give dealer facedown card
    const dealerFaceDown = this.cards.shift();
    if (dealerFaceDown) {
      this.dealer.setFaceDown(dealerFaceDown);
      this.cards.push(dealerFaceDown);
      this.cardsUsed++;
    }

    // Second round: give each player another card
    for (const player of this.players) {
      const card = this.cards.shift();
      if (card) {
        player.hand.addCard(card);
        this.cards.push(card);
        this.cardsUsed++;
      }
    }

    // Give dealer a face-up card
    const dealerCard = this.cards.shift();
    if (dealerCard) {
      this.dealer.hand.addCard(dealerCard);
      this.cards.push(dealerCard);
      this.cardsUsed++;
    }
  }
}
