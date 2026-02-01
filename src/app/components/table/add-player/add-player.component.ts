import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Player } from '../../../class/player';

@Component({
  selector: 'app-add-player',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-player.component.html',
  styleUrls: ['./add-player.component.scss']
})
export class AddPlayerComponent {
  @Output() person = new EventEmitter<Player>();
  playerName: string = '';

  create(name: string): void {
    const trimmed = name ? name.trim() : '';
    if (!trimmed) return;
    const p = new Player(trimmed);
    this.person.emit(p);
    this.playerName = '';
  }
}
