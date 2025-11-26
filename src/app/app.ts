import { Component, signal } from '@angular/core';
import { ImcInputBoard } from './imc-input-board/imc-input-board';

@Component({
  selector: 'app-root',
  imports: [ImcInputBoard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('imcApp');
}
