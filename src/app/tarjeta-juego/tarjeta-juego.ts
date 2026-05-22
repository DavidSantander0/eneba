import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface Game {
  id: number;
  title: string;
  price: number;
  originalPrice: number;
  platform: string;
  imageUrl: string;
  discount: number;
}

@Component({
  selector: 'app-tarjeta-juego',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta-juego.html',
  styleUrl: './tarjeta-juego.css'
})
export class TarjetaJuegoComponent {
  @Input({ required: true }) game!: Game;

  // Lógica interna: controla si la tarjeta está girada o no
  isFlipped: boolean = false;

  // Emisor de Evento (completa los 2 requeridos): Acción de compra al hacer click
  @Output() addToCart = new EventEmitter<Game>();

  // Evento DOM 1: Alternar estado al entrar/salir el mouse
  toggleFlip(state: boolean): void {
    this.isFlipped = state;
  }

  // Evento DOM 2: Acción al clickear el botón de compra
  onAddToCart(event: Event): void {
    event.stopPropagation(); // Evitamos que el click afecte al contenedor
    this.addToCart.emit(this.game);
  }
}