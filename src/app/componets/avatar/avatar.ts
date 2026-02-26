import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [RouterOutlet, Avatar],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
colorFondo = signal<string>('#3498ab');
tamano = signal<number>(150);
tieneLentes = signal<boolean>(false);  
tipoExpresion = signal<number>(1);
cambiarColor(event: Event){ 
const imput= event.target as HTMLInputElement;
this.colorFondo.set(imput.value);
}
cambiarTamano(event: Event){
const imput= event.target as HTMLInputElement;
this.tamano.set(Number(imput.value));
}
toggleLentes(){
this.tieneLentes.update(flag => !flag);
}
toggleExpresion(){
this.tipoExpresion.update(value => value === 1 ? 2 : 1);
}
}
