import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  nombre: string = 'Rafael';
  rol: 'admin' | 'alumno' = 'alumno';
  activo: boolean = true;

  toggleEstado(): void {
    this.activo = !this.activo;
  }
}