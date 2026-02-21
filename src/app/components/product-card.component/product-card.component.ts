import { Component, Input } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-card',
    standalone: true,
    templateUrl: './product-card.component.html',
    styleUrl: './product-card.component.css' // se puede hacer un arreglo con x cantidad de estilos
})
export class ProductCardComponent {
    @Input({required:true})product!: Product;
}