import { Component, effect, inject} from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateProductRequest, Product, UpdateProductRequest } from '../../Model/product.model';
import { StoreProduct } from '../../Store/StoreProduct';
import { ModalService } from '../../Services/modal.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-form-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './form-product.html',
  styleUrl: './form-product.css',
})
export class FormProduct {
  

  
  private svStoreProduct= inject(StoreProduct);
  private svModal = inject(ModalService);

  form: FormGroup;
  isEditMode = false;
  isOpen = this.svModal.open$;
  selected = this.svModal.selected$;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
    });


    effect(() => {
      const product = this.selected();
      if(product){
        this.openEdit(product)
      }else {
        this.openCreate()
      }
    })
  }
  

  save() {
    if (this.form.invalid) return;
    debugger
    if(!this.isEditMode) {
      this.newProduct()
      this.close()
    } else {
      this.updateProduct()
      this.close()
    }
      
   
  }

  private openCreate() {
    this.isEditMode = false;
    this.form.reset({
      id: '',
      name: '',
      price: 0,
      stock: 0,
    });
    
  }

 private openEdit(product: Product) {
    this.isEditMode = true;
    this.form.patchValue(product);
    
  }

  private newProduct() {
    const tmpInfo: CreateProductRequest = {
      name: this.form.value.name,
      price: this.form.value.price,
      initialStock: this.form.value.stock,
    };
    
    this.svStoreProduct.add(tmpInfo)
  }

  
  private updateProduct() {
    const id = this.form.value.id;
    const tmpInfo: UpdateProductRequest = {
      name: this.form.value.name,
      price: this.form.value.price
    };
    this.svStoreProduct.update(id,tmpInfo);
  }

  close() {
    this.svModal.close()
  }
  
}
