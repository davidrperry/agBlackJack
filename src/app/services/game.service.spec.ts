import { TestBed } from '@angular/core/testing';
import { GameService } from './game.service';
import { Player } from '../class/player';
import { Dealer } from '../class/dealer';

describe('GameService', () => {
  let service: GameService;
  let players: Player[];
  let dealer: Dealer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameService);
    players = [new Player('Player 1'), new Player('Player 2')];
    dealer = new Dealer();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('initialiseGame', () => {
    it('should initialize the game with players, dealer, and number of decks', () => {
      const numberOfDecks = 1;
      service.initialiseGame(players, dealer, numberOfDecks);

      expect(service.isInitialised).toBe(true);
    });

    it('should create the correct number of cards', () => {
      const numberOfDecks = 1;
      service.initialiseGame(players, dealer, numberOfDecks);

      // 52 cards per deck
      expect((service as any).cards.length).toBe(52);
    });

    it('should create 104 cards for 2 decks', () => {
      const numberOfDecks = 2;
      service.initialiseGame(players, dealer, numberOfDecks);

      expect((service as any).cards.length).toBe(104);
    });

    it('should shuffle the cards', () => {
      service.initialiseGame(players, dealer, 1);
      const cards1 = [...(service as any).cards];

      service.initialiseGame(players, dealer, 1);
      const cards2 = [...(service as any).cards];

      // Check that the shuffled decks are different (very high probability)
      const isSame = cards1.every((card, index) => 
        card.face === cards2[index].face && card.suit === cards2[index].suit
      );
      expect(isSame).toBe(false);
    });

    it('should set cardsUntilShuffle between 25% and 100% of total cards', () => {
      service.initialiseGame(players, dealer, 1);
      const cardsUntilShuffle = (service as any).cardsUntilShuffle;
      const totalCards = 52;

      expect(cardsUntilShuffle).toBeGreaterThanOrEqual(Math.floor(totalCards * 0.25));
      expect(cardsUntilShuffle).toBeLessThanOrEqual(totalCards);
    });
  });

  describe('deal', () => {
    beforeEach(() => {
      service.initialiseGame(players, dealer, 1);
    });

    it('should give each player one card in first round', () => {
      service.deal();

      players.forEach(player => {
        expect(player.hand.cards.length).toBeGreaterThan(0);
      });
    });

    it('should give dealer a facedown card', () => {
      service.deal();

      expect(dealer.faceDown).toBeTruthy();
    });

    it('should give dealer a face-up card', () => {
      service.deal();

      expect(dealer.hand.cards.length).toBeGreaterThan(0);
    });

    it('should give each player 2 cards after deal', () => {
      service.deal();

      players.forEach(player => {
        expect(player.hand.cards.length).toBe(2);
      });
    });

    it('should give dealer 1 face-up card and 1 facedown card', () => {
      service.deal();

      expect(dealer.faceDown).toBeTruthy();
      expect(dealer.hand.cards.length).toBe(1);
    });

    it('should increment cardsUsed', () => {
      const initialCardsUsed = (service as any).cardsUsed;
      service.deal();

      // 2 players * 2 cards each + 1 dealer facedown + 1 dealer faceup = 6 cards used
      expect((service as any).cardsUsed).toBe(initialCardsUsed + 6);
    });

    it('should recycle cards back to the deck', () => {
      const initialDeckSize = (service as any).cards.length;
      service.deal();

      // Cards should be recycled, so deck size should remain the same
      expect((service as any).cards.length).toBe(initialDeckSize);
    });

    it('should cycle through the deck', () => {
      const firstCard = (service as any).cards[0];
      service.deal();

      // The first card should have been used and recycled to the back
      // 2 players * 2 cards + 1 dealer facedown + 1 dealer faceup = 6 cards used
      const recycledCardIndex = (service as any).cards.length - 6;
      const recycledCard = (service as any).cards[recycledCardIndex];
      expect(recycledCard.face).toBe(firstCard.face);
      expect(recycledCard.suit).toBe(firstCard.suit);
    });
  });

  describe('card deck creation', () => {
    it('should have all 52 unique cards in a deck', () => {
      service.initialiseGame(players, dealer, 1);
      const cards = (service as any).cards;

      const uniqueCards = new Set(cards.map((card: any) => `${card.face}-${card.suit}`));
      expect(uniqueCards.size).toBe(52);
    });

    it('should have correct card values', () => {
      service.initialiseGame(players, dealer, 1);
      const cards = (service as any).cards;

      const faceToValue: { [key: string]: number } = {
        '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
        'J': 10, 'Q': 10, 'K': 10, 'A': 11
      };

      cards.forEach((card: any) => {
        expect(card.value).toBe(faceToValue[card.face]);
      });
    });

    it('should have all four suits represented', () => {
      service.initialiseGame(players, dealer, 1);
      const cards = (service as any).cards;

      const suits = new Set(cards.map((card: any) => card.suit));
      expect(suits.size).toBe(4);
    });
  });
});
