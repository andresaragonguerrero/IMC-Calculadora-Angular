import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImcService {
  // se encarga de calcular el IMC
  calculateImc(height: number, weight: number): number {
    return weight / (height * height) * 10000;
  }

  // se encarga de categorizar el peso
  categorizeWeight(imc: number) {
    if (imc < 18.5) {
      return 'bajo peso';
    } else if (imc >= 18.5 && imc < 25) {
      return 'el peso normal';
    } else if (imc >= 25 && imc < 30) {
      return 'sobrepeso';
    } else {
      return 'obesidad';
    }
  }

  // muestra un mensaje para colocar en el HTML
  showMessage(name: string, height: number, weight: number) {
    const response = document.getElementById('section-response');
    const p = document.createElement('p');
    p.textContent = `Hola ${name}, tu IMC es ${this.calculateImc(height, weight)} y tienes ${this.categorizeWeight(this.calculateImc(height, weight))}.`;
    response?.appendChild(p);
    // alert(
    //   `Hola ${name}, tu IMC es ${this.calculateImc(height, weight)} y tienes ${this.categorizeWeight(this.calculateImc(height, weight))}.`
    // );
  }
}
