import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// 1. Aquí traemos la nueva Ficha desde su carpeta
import { FichaEstudianteComponent } from './ficha-estudiante/ficha-estudiante';

@Component({
  selector: 'app-root',
  // 2. Aquí le decimos a Angular que vamos a usar la Ficha
  imports: [RouterOutlet, FichaEstudianteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Taller Data Binding Finalizado');
}
