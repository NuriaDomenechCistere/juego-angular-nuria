import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-juego',
  standalone: false,
  templateUrl: './juego.component.html',
  styleUrls: ['./juego.component.css']
})
export class JuegoComponent implements OnInit {

  @Input() nombre: string = '';
  @Input() apellido: string = '';
  @Input() rangoMaximo: number = 0;
  @Input() numeroIntentos: number = 0;

  numeroSecreto: number = 0;
  numeroDelUsuario: string = '';
  intentosQueQuedan: number = 0;
  mensajeResultado: string = '';
  juegoTerminado: boolean = false;
  haGanado: boolean = false;


  ngOnInit() {
    this.numeroSecreto = Math.floor(Math.random() * this.rangoMaximo);
    this.intentosQueQuedan = this.numeroIntentos;
    //Comprobar funcionamiento correcto de número
    console.log('Número secreto:', this.numeroSecreto);
  }

  comprobarNumero() {
    let numero: number = Number(this.numeroDelUsuario);
    //Primero restamos un intento al número de intentos
    this.intentosQueQuedan = this.intentosQueQuedan - 1;

    //Comprobaciones
    if (numero === this.numeroSecreto) {
      this.mensajeResultado = 'Zorionak! Has acertado el número.';
      this.juegoTerminado = true;
      this.haGanado = true;
    }
    else {
      let diferencia: number = this.numeroSecreto - numero;
      
      if (diferencia === 1) {
        this.mensajeResultado = 'Caliente';
      } else if (diferencia === 2) {
        this.mensajeResultado = 'Templado';
      } else if (diferencia === 3){
        this.mensajeResultado = 'Frío';
      } else{
        this.mensajeResultado = 'Te pasaste';
      }
      
      this.verificarSiPerdio();
    }

    //Número en blanco de nuevo
    this.numeroDelUsuario = '';
  }

  //Comprobar intentos
  verificarSiPerdio() {
    if (this.intentosQueQuedan === 0) {
      this.mensajeResultado = `Has perdido, el número secreto era ${this.numeroSecreto}`;
      this.juegoTerminado = true;
      this.haGanado = false;
    }
  }

}