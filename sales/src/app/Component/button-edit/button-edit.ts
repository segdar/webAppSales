import { Component, inject, Input } from '@angular/core';
import { ModalService } from '../../Services/modal.service';
import { Product } from '../../Model/product.model';

@Component({
  selector: 'app-button-edit',
  standalone: true,
  imports: [],
  templateUrl: './button-edit.html',
  styleUrl: './button-edit.css',
})
export class ButtonEdit {
   @Input({ required: true }) product!: Product;

  private svmodal = inject(ModalService);

  onProductSelected(){
    this.svmodal.openForEdit(this.product)
  }


}
