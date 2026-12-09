import { Component, signal } from '@angular/core';
import { Menu } from './menu/menu';
import { Listado } from './listado/listado';
import { UserProfile } from './user-profile/user-profile';
import { TaskCounter } from './task-counter/task-counter';
import { UserList } from './user-list/user-list';

@Component({
  selector: 'app-root',
  imports: [Menu, Listado, UserProfile, TaskCounter, UserList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('primerProyecto');
}