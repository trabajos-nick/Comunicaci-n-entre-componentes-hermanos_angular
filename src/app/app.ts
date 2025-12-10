import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraInteraccionComponent } from './components/barra-interaccion/barra-interaccion';
import { BarraNavegacion } from './components/barra-navegacion/barra-navegacion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BarraInteraccionComponent, BarraNavegacion],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
