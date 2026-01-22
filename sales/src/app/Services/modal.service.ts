import { Injectable, signal } from "@angular/core";
import { Product } from "../Model/product.model";



@Injectable({ providedIn: 'root' })
export class ModalService {

  private _open = signal(false);
  private _selected = signal<Product | null>(null);


  open$ = this._open.asReadonly();
  selected$ = this._selected.asReadonly();

  openForEdit(item: Product) {
    this._selected.set(item);
    this._open.set(true);
    debugger
  }

  openForCreate() {
    this._selected.set(null);
    this._open.set(true);
    debugger
  }

  close() {
    this._open.set(false);
    this._selected.set(null);
  }
}