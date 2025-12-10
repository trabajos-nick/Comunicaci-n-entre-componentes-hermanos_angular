import { Component } from '@angular/core';
import { CommunicationService } from '../../services/communication';

@Component({
  selector: 'app-barra-interaccion',
  standalone: true,
  templateUrl: './barra-interaccion.html',
  styleUrls: ['./barra-interaccion.scss']
})
export class BarraInteraccionComponent {
  selected = 'opcion1';

  constructor(private communicationService: CommunicationService) {}

  selectOption(op: string) {
    this.selected = op;
    this.communicationService.changeSelection(op);
  }
}
