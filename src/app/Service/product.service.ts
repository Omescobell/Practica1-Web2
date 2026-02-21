import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map, Observable } from "rxjs";
import { Product } from "../models/product.model";

// Angular crea 1 sola instancia y no necesita crearse en cada modulo o componente
@Injectable({ providedIn: 'root' })
export class ProductService {

    constructor(private http: HttpClient) {}

    getAll(): Observable<Product[]> {
        return this.http.get('/assets/products.xml', { responseType: 'text' }).pipe(
            map(xmlText => this.parseProductsXml(xmlText))
        );
    }

    private parseProductsXml(xmlText: string): Product[] {
        const parser = new DOMParser();
        const doc = parser.parseFromString(xmlText, 'application/xml');
        if (doc.getElementsByTagName('parsererror').length > 0) {
            console.error('Error al parsear el XML');
            return [];
        }
        const nodes = Array.from(doc.getElementsByTagName('product'));
        return nodes.map(node => ({
            id:        this.getNumber(node, 'id'),
            name:      this.getText(node, 'name'),
            description: this.getText(node, 'description'),
            unitPrice: this.getNumber(node, 'unitPrice'),
            image:     this.getText(node, 'image'),
            stock:     this.getNumber(node, 'stock'),
        }));
    }

    private getText(parent: Element, tag: string): string {
        return parent.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
    }

    private getNumber(parent: Element, tag: string): number {
        const n = Number(this.getText(parent, tag));
        return Number.isFinite(n) ? n : 0;
    }

    private getBoolean(parent: Element, tag: string): boolean {
        const value = this.getText(parent, tag).toLowerCase();
        return value === 'true' || value === '1' || value === 'yes';
    }
}