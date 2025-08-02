import { Injectable } from '@angular/core';

export interface Producto {
  id: number,
  nombre: string,
  descripcion: string,
  imagen: string
}

@Injectable({
  providedIn: 'root'
})

export class ProductosServicio {
  
  //arreglo de productos
  private productos:Producto[] = [
    {
      id: 1,
      nombre: 'Mi Producto 1',
      descripcion : 'Descripción breve del producto 1.',
      imagen: '/assets/images/img1.png'
    },
    {
      id: 2,
      nombre: 'Producto 2',
      descripcion: 'Descripción breve del producto 2.',
      imagen: '/assets/images/img2.png'
    },
    {
      id: 3,
      nombre: 'Producto nuevo',
      descripcion: 'Descripción breve del producto 3.',
      imagen: '/assets/images/img3.png'
    },
  ];

  getProductos():Producto[] {
    return this.productos;
  } 
}
