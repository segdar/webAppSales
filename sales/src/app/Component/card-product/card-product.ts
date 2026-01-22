import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../Model/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-product.html',
  styleUrl: './card-product.css',
})
export class CardProduct {
  @Input() item!: Product;

  @Output() select = new EventEmitter<Product>();

  onSelect() {
    this.select.emit(this.item);
  }

  getStockBadgeClass(stock: number): string {
    if (stock > 10) return 'bg-success-subtle text-success border border-success-subtle';
    if (stock > 0) return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
    return 'bg-danger-subtle text-danger border border-danger-subtle';
  }
}
