import { Component } from '@angular/core';

@Component({
  selector: 'app-task-counter',
  standalone: true,
  imports: [],
  templateUrl: './task-counter.html',
  styleUrl: './task-counter.css',
})
export class TaskCounter {
  contador: number = 0;

  incrementar(): void {
    this.contador++;
  }

  decrementar(): void {
    this.contador--;
  }

  resetear(): void {
    this.contador = 0;
  }
}