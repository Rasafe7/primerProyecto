import { Component } from '@angular/core';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [],
  templateUrl: './listado.html',
  styleUrl: './listado.css',
})
export class Listado {
  numeros: number[] = [1, 2, 3, 4];
  numeroSeleccionado: number | null = null;

  seleccionarNumero(numero: number): void {
    this.numeroSeleccionado = numero;
  }
}