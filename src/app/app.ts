import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyCmp } from './canvas';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MyCmp],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {
  protected readonly title = signal('austinscode-RE');
}
