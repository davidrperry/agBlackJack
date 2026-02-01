import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Player } from '../../class/player';
import { Dealer } from '../../class/dealer';
import { AddPlayerComponent } from './add-player/add-player.component';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, AddPlayerComponent],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent {
  players: Player[] = [];
  dealer: Dealer;
  cardsDealt: boolean = false;

  constructor(public gameService: GameService) {
    this.dealer = new Dealer();
  }

  addPlayer(player: Player): void {
    this.players.push(player);
  }

  startGame(): void {
    const numberOfDecks = 1;
    this.gameService.initialiseGame(this.players, this.dealer, numberOfDecks);
  }

  dealCards(): void {
    this.gameService.deal();
    this.cardsDealt = true;
  }
}

