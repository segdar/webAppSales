import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { CardProduct } from "../card-product/card-product";
import { ButtonEdit } from "../button-edit/button-edit";
import { ButtonDelete } from "../button-delete/button-delete";
import { CommonModule } from '@angular/common';
import { StoreProduct } from '../../Store/StoreProduct';
import { ButtonCreate } from "../button-create/button-create";
import { FormProduct } from "../form-product/form-product";


@Component({
  selector: 'app-list-product',
  standalone:true,
  imports: [CommonModule, CardProduct, ButtonEdit, ButtonDelete, ButtonCreate, FormProduct],
  templateUrl: './list-product.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './list-product.css',
})
export class ListProduct implements OnInit{
 
  private readonly svStore= inject(StoreProduct);
  products = this.svStore.Products;


   ngOnInit(): void {
    this.svStore.load();
  }


}
