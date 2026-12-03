import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-counter',
  styleUrl: './task-counter.css',
  templateUrl: './task-counter.html',
})
export class TaskCounter {

private contador: number=0;

incrementar(){
  this.contador++;
}

decrementar(){
  this.contador--;
}

resetear(){
  this.contador=0;
}

obtenerValor(){
  return this.contador;
}

}
