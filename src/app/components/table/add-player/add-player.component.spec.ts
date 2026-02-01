import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AddPlayerComponent } from './add-player.component';

describe('AddPlayerComponent', () => {
  let component: AddPlayerComponent;
  let fixture: ComponentFixture<AddPlayerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddPlayerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddPlayerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('does not emit when name is empty', () => {
    const emitted: any[] = [];
    component.person.subscribe((p) => emitted.push(p));

    const input = fixture.debugElement.query(By.css('input')).nativeElement as HTMLInputElement;
    const button = fixture.debugElement.query(By.css('button')).nativeElement as HTMLButtonElement;

    input.value = '';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    button.click();
    fixture.detectChanges();

    expect(emitted.length).toBe(0);
  });

  it('emits player with correct name', () => {
    const emitted: any[] = [];
    component.person.subscribe((p) => emitted.push(p));

    const input = fixture.debugElement.query(By.css('input')).nativeElement as HTMLInputElement;
    const button = fixture.debugElement.query(By.css('button')).nativeElement as HTMLButtonElement;

    input.value = 'Alice';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    button.click();
    fixture.detectChanges();

    expect(emitted.length).toBe(1);
    expect(emitted[0].name).toBe('Alice');
  });
});
