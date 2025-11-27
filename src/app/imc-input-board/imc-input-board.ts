import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// servicios
import { ImcService } from '../services/imc-service';

@Component({
  selector: 'app-imc-input-board',
  imports: [FormsModule],
  templateUrl: './imc-input-board.html',
  styleUrl: './imc-input-board.css',
})
export class ImcInputBoard {
  // constructor
  constructor(private imcService: ImcService) {}

  // propiedades
  name: string = '';
  height: number = 0;
  weight: number = 0;
  system: 'metric' | 'imperial' = 'metric';

  // funciones
  calculateImc(height: number, weight: number) {
    this.imcService.calculateImc(height, weight);
  }

  categorizeWeight(imc: number) {
    this.imcService.categorizeWeight(imc);
  }

  showMessage(name: string, height: number, weight: number) {
    if (this.system === 'imperial') {
      height = height * 0.3048;
      weight = weight * 0.4536;
    }
    this.imcService.showMessage(name, height, weight);
  }
}

