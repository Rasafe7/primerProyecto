import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-profile',
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile {
  nombre: string = 'Rafael';
  rol: 'admin' | 'alumno' = 'alumno';
  activo: boolean = true;

  toggleEstado(){
  this.activo = !this.activo;
  }
  
}
