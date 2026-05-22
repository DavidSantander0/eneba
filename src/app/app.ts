import { Component } from '@angular/core';
import { TarjetaJuegoComponent, Game } from './tarjeta-juego/tarjeta-juego';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TarjetaJuegoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  cartCount: number = 0;

  featuredGames: Game[] = [
    { 
      id: 1, 
      title: 'Zelda', 
      platform: 'PC / Ubisoft Connect', 
      price: 25.99, 
      originalPrice: 49.99, 
      discount: 48, 
      imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co69u0.png' 
    },
    { 
      id: 2, 
      title: '1380 RP: League of Legends: ', 
      platform: 'PC / Riot Games', 
      price: 9.50, 
      originalPrice: 10.99, 
      discount: 13, 
      imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co49wj.png' 
    },
    { 
      id: 3, 
      title: 'Assassin\'s Creed Unity', 
      platform: 'PC / Ubisoft Connect', 
      price: 4.50, 
      originalPrice: 29.99, 
      discount: 85, 
      imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1x7f.png' 
    },
    
  ];

  handleGameSelection(game: Game): void {
    console.log(`Detalles solicitados para el producto: ${game.title}`);
    // Lógica adicional para navegar a la página del producto
  }

  handleAddToCart(game: Game): void {
    this.cartCount++;
    console.log(`Producto añadido al carrito: ${game.title}. Total de ítems: ${this.cartCount}`);
  }
}