import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-videojuegos',
  imports: [FormsModule],
  templateUrl: './videojuegos.html',
  styleUrl: './videojuegos.css',
})
export class Videojuegos {
videojuegos : string[]= [];
nuevoVideojuego : string="";
addjuego(){
 if(this.nuevoVideojuego && this.nuevoVideojuego.trim() ){
  this.videojuegos.push(this.nuevoVideojuego.trim());
  this.nuevoVideojuego="";
 }

}}
