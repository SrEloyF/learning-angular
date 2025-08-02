import { Component } from '@angular/core';
import { Producto, ProductosServicio } from '../../services/productos-servicio';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styles: ``
})
export class Products {

  //arreglo de productos (interface)
  productos:Producto[] = [];
  cantidadMaxima: number = 5;

  constructor(private productoService:ProductosServicio){
    this.productos = this.productoService.getProductos();
  }

}
