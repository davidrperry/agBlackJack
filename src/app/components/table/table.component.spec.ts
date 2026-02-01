import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TableComponent } from './table.component';
import { Player } from '../../class/player';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows add-player component when no players', () => {
    const addPlayerComponent = fixture.debugElement.query(By.css('app-add-player'));
    expect(addPlayerComponent).toBeTruthy();
  });

  it('does not show players-cards when no players', () => {
    const playersCards = fixture.debugElement.query(By.css('.players-cards'));
    expect(playersCards).toBeFalsy();
  });

  it('shows player card with correct name when players exist', () => {
    const player = new Player('Alice');
    component.players.push(player);
    fixture.detectChanges();

    const playerCard = fixture.debugElement.query(By.css('.player-card'));
    const cardName = fixture.debugElement.query(By.css('.card-name'));

    expect(playerCard).toBeTruthy();
    expect(cardName.nativeElement.textContent).toBe('Alice');
  });

  it('shows multiple player cards', () => {
    const player1 = new Player('Alice');
    const player2 = new Player('Bob');
    component.players.push(player1, player2);
    fixture.detectChanges();

    const playerCards = fixture.debugElement.queryAll(By.css('.player-card'));
    expect(playerCards.length).toBe(2);
    expect(playerCards[0].query(By.css('.card-name')).nativeElement.textContent).toBe('Alice');
    expect(playerCards[1].query(By.css('.card-name')).nativeElement.textContent).toBe('Bob');
  });

  it('shows add-player component even when players exist', () => {
    const player = new Player('Alice');
    component.players.push(player);
    fixture.detectChanges();

    const addPlayerComponent = fixture.debugElement.query(By.css('app-add-player'));
    expect(addPlayerComponent).toBeTruthy();
  });
});
