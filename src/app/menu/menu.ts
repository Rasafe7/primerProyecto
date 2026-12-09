import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [],
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  menuAbierto: boolean = false;

  alternarMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }
}