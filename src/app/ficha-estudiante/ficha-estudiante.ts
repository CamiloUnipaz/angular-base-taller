import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha-estudiante',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ficha-estudiante.html',
  styleUrl: './ficha-estudiante.css',
})
export class FichaEstudianteComponent {
  // Variables clásicas para el Two-Way Binding
  nombre = '';
  codigo = 0;
  programa = '';
  semestre = 1;
  correo = '';
  tieneBeca = false;
  colorFavorito = '#004a99';

  // Signals (Angular 21) pedidos en el taller
  contadorGuardados = signal(0);
  estadoMensaje = signal('Esperando datos...');

  // Event Binding: Función para guardar
  guardar(): void {
    if (this.nombre && this.correo) {
      this.contadorGuardados.update((v) => v + 1);
      this.estadoMensaje.set('¡Datos guardados! Intento: ' + this.contadorGuardados());
    }
  }

  // Event Binding: Función para limpiar
  limpiar(): void {
    this.nombre = '';
    this.codigo = 0;
    this.programa = '';
    this.semestre = 1;
    this.correo = '';
    this.estadoMensaje.set('Formulario reiniciado');
  }

  // Bonus: Validar correo Unipaz
  correoValido(): boolean {
    return this.correo.includes('@unipaz.edu.co');
  }
}
