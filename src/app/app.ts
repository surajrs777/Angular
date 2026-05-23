import { Component, signal } from '@angular/core';
import { Calculator } from './calculator/calculator';
import { TODO } from './todo/todo';

@Component({
  selector: 'app-root',
  // imports: [Calculator],
  imports: [TODO],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular20-Projects');
}
