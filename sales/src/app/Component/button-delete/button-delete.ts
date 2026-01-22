import { Component, inject, Input } from '@angular/core';
import { ModalService } from '../../Services/modal.service';
import { StoreProduct } from '../../Store/StoreProduct';

@Component({
  selector: 'app-button-delete',
  standalone: true,
  imports: [],
  templateUrl: './button-delete.html',
  styleUrl: './button-delete.css',
})
export class ButtonDelete {
   @Input({ required: true }) idproduct!: string;

  private svStoreProduct = inject(StoreProduct);

  onProductSelected(){
    this.svStoreProduct.delete(this.idproduct)
  }

}
