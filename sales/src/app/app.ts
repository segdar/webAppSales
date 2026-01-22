import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListProduct } from "./Component/list-product/list-product";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListProduct],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sales');
}
