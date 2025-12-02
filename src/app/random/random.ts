import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RandomService } from '../random';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
private randomService = inject(RandomService);

@Input() maxVal: number = 10;

generatedValue: number | null = null;
message: string = '';
isLowValue: boolean = false;

generate() {
    this.generatedValue = this.randomService.getRandomNumber(this.maxVal);
    
  
    const threshold = 0.5 * this.maxVal;

    if (this.generatedValue <= threshold) {
      this.message = 'Wartość jest mniejsza lub równa połowie zakresu.';
      this.isLowValue = true; 
    } else {
      this.message = 'Wartość jest w górnej połowie zakresu.';
      this.isLowValue = false; 
    }
  }
}
