import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Player } from '../../class/player';
import { Dealer } from '../../class/dealer';
import { AddPlayerComponent } from './add-player/add-player.component';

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

  constructor() {
    this.dealer = new Dealer();
  }

  addPlayer(player: Player): void {
    this.players.push(player);
  }
}
