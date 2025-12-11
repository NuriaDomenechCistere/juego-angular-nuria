import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  
standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  nombre: string = '';
  apellido: string = '';
  rangoMaximo: number = 0;
  numeroIntentos: number = 0;
  juegoEmpezado: boolean = false;

  guardarConfiguracion(datos: any) {
    this.nombre = datos.nombre;
    this.apellido = datos.apellido;
    this.rangoMaximo = datos.rangoMaximo;
    this.numeroIntentos = datos.numeroIntentos;
    this.juegoEmpezado = true;
  }

}