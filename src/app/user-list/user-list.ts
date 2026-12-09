import { Component } from '@angular/core';

export interface Usuario {
  id: number;
  nombre: string;
  rol: string;
  estado: boolean;
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  usuarios: Usuario[] = [
    { id: 1, nombre: 'Ana García', rol: 'Administrador', estado: true },
    { id: 2, nombre: 'Carlos Pérez', rol: 'Editor', estado: false },
    { id: 3, nombre: 'Laura Martínez', rol: 'Usuario', estado: true },
    { id: 4, nombre: 'David López', rol: 'Invitado', estado: false }
  ];

  cambiarEstado(usuario: Usuario): void {
    usuario.estado = !usuario.estado;
  }
}