import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CommunicationService } from '../../services/communication';

interface OpcionNavegacion {
  texto: string;
  ruta?: string;
  esFuncional: boolean;
}

@Component({
  selector: 'app-barra-navegacion',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './barra-navegacion.html',
  styleUrl: './barra-navegacion.scss',
})
export class BarraNavegacion implements OnInit, OnDestroy {
  titulo = 'Navegación';
  opciones: OpcionNavegacion[] = [];
  opcionSeleccionada = '';
  private subscription?: Subscription;

  // Configuración de opciones según la selección del componente 1
  private opcionesPorSeleccion: { [key: string]: { titulo: string; opciones: OpcionNavegacion[] } } = {
    opcion1: {
      titulo: 'Opciones de Navegación 1',
      opciones: [
        { texto: 'Vista A', ruta: '/a', esFuncional: true },
        { texto: 'Vista B', ruta: '/b', esFuncional: true },
        { texto: 'Vista C', ruta: '/c', esFuncional: true },
        { texto: 'Opción 4', esFuncional: false },
        { texto: 'Opción 5', esFuncional: false }
      ]
    },
    opcion2: {
      titulo: 'Opciones de Navegación 2',
      opciones: [
        { texto: 'Vista A', ruta: '/a', esFuncional: true },
        { texto: 'Vista B', ruta: '/b', esFuncional: true },
        { texto: 'Vista C', ruta: '/c', esFuncional: true },
        { texto: 'Opción D', esFuncional: false },
        { texto: 'Opción E', esFuncional: false },
        { texto: 'Opción F', esFuncional: false }
      ]
    },
    opcion3: {
      titulo: 'Opciones de Navegación 3',
      opciones: [
        { texto: 'Vista A', ruta: '/a', esFuncional: true },
        { texto: 'Vista B', ruta: '/b', esFuncional: true },
        { texto: 'Vista C', ruta: '/c', esFuncional: true },
        { texto: 'Opción G', esFuncional: false }
      ]
    }
  };

  constructor(
    private communicationService: CommunicationService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Inicializar con la selección actual del servicio
    const seleccionInicial = this.communicationService.currentSelection;
    this.actualizarOpciones(seleccionInicial);

    // Suscribirse a los cambios del servicio
    this.subscription = this.communicationService.selectedButton$.subscribe(seleccion => {
      this.actualizarOpciones(seleccion);
    });

    // Detectar la ruta actual para marcar la opción activa
    this.router.events.subscribe(() => {
      this.opcionSeleccionada = this.router.url;
    });
    this.opcionSeleccionada = this.router.url || '/a';
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  private actualizarOpciones(seleccion: string) {
    const config = this.opcionesPorSeleccion[seleccion];
    if (config) {
      this.titulo = config.titulo;
      this.opciones = config.opciones;
    }
  }

  esActiva(ruta: string): boolean {
    return this.opcionSeleccionada === ruta;
  }
}
