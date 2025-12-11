// src/app/app.module.ts

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Para ngModel

import { AppComponent } from './app.component';
import { FormularioComponent } from './formulario/formulario.component';
import { JuegoComponent } from './juego/juego.component';

@NgModule({
  declarations: [
    AppComponent,
    FormularioComponent,
    JuegoComponent
  ],
  imports: [
    BrowserModule,   // Incluye CommonModule
    FormsModule      // Necesario para [(ngModel)]
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
