import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="container">
      <h1>{{ title }}</h1>
      <p>{{ subtitle }}</p>
      <div class="counter">
        <p>Counter: {{ counter }}</p>
        <button (click)="incrementCounter()">Increment</button>
        <button (click)="resetCounter()">Reset</button>
      </div>
    </div>
  `,
  styles: [
    `
      .container {
        text-align: center;
        padding: 2rem;
        font-family: Arial, sans-serif;
      }
      h1 {
        color: #333;
      }
      .counter {
        margin-top: 2rem;
      }
      button {
        margin: 0 0.5rem;
        padding: 0.5rem 1rem;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
      }
      button:hover {
        background-color: #0056b3;
      }
    `
  ]
})
export class AppComponent {
  title = 'Welcome to Angular';
  subtitle = 'A simple page example';
  counter = 0;

  incrementCounter() { this.counter++; }
  resetCounter() { this.counter = 0; }
}