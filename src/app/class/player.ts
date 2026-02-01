import { Hand } from './hand';

export class Player {
  name: string;
  id: string;
  hand: Hand;

  constructor(name = 'Player') {
    this.name = name;
    this.id = Player.generateGuid();
    this.hand = new Hand();
  }

  private static generateGuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}
