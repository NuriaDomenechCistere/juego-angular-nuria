import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-formulario',
  standalone:false,
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {
  @Input() bloqueado: boolean = false;
  
  @Output() enviarConfig = new EventEmitter<any>();
//Variables y errores del formulario
  nombreJugador: string = '';
  apellidoJugador: string = '';
  rangoMax: string = '';
  intentos: string = '';
  errorNombre: string = '';
  errorApellido: string = '';
  errorRango: string = '';
  errorIntentos: string = '';

  nombreValido(): boolean {
    if (this.nombreJugador.trim() === '') {
      this.errorNombre = 'El nombre no puede estar vacío';
      return false;
    }
    else {
      this.errorNombre = '';
      return true;
    }
  }

  apellidoValido(): boolean {
    if (this.apellidoJugador.trim() === '') {
      this.errorApellido = 'El apellido no puede estar vacío';
      return false;
    }
    else {
      this.errorApellido = '';
      return true;
    }
  }

  rangoValido(): boolean {
    if (this.rangoMax === '') {
      this.errorRango = 'El rango no puede estar vacío';
      return false;
    }
    else if (isNaN(Number(this.rangoMax))) {
      this.errorRango = 'El valor introducido no es un número';
      return false;
    }
    else if (Number(this.rangoMax) < 4) {
      this.errorRango = 'El rango debe ser como mínimo 4';
      return false;
    }
    else {
      this.errorRango = '';
      return true;
    }
  }

  intentosValidos(): boolean {
    if (this.intentos === '') {
      this.errorIntentos = 'Los intentos no pueden estar vacíos';
      return false;
    }
    else if (isNaN(Number(this.intentos))) {
      this.errorIntentos = 'El valor introducido no es un número';
      return false;
    }
    else if (Number(this.intentos) < 1) {
      this.errorIntentos = 'Debe haber al menos 1 intento';
      return false;
    }
    else {
      this.errorIntentos = '';
      return true;
    }
  }

  formularioCompleto(): boolean {
    let nombreOk: boolean = this.nombreValido();
    let apellidoOk: boolean = this.apellidoValido();
    let rangoOk: boolean = this.rangoValido();
    let intentosOk: boolean = this.intentosValidos();
    
    if (nombreOk && apellidoOk && rangoOk && intentosOk) {
      return true;
    } else {
      return false;
    }
  }

recogerDatos(): void {
  let configuracion = {
    nombre: this.nombreJugador.trim(),
    apellido: this.apellidoJugador.trim(),
    rangoMaximo: Number(this.rangoMax),
    numeroIntentos: Number(this.intentos)
  };


  this.enviarConfig.emit(configuracion);
}
}