import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Videojuegos } from "./components/videojuegos/videojuegos";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Videojuegos],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  meuproyecto = 'angular-15-minutos';
  descripcion = 'angular moderno';
  profesor ='Pichau';
}

