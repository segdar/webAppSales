import { computed, inject, Injectable, signal } from "@angular/core";
import { CreateProductRequest, Product, UpdateProductRequest } from "../Model/product.model";
import { ProductService } from "../Services/product.service";
import { filter } from "rxjs";


@Injectable({
  providedIn: 'root',
})
export class StoreProduct {

    
    private _data = signal<Map<string,Product>>(new Map())


    private readonly svProduct = inject(ProductService);

    public readonly Products  = computed(() => Array.from(this._data().values()))

    public load() {
        this.svProduct.getAll().subscribe({
            next: (data) => {
                const map = new Map<string, Product>(
                    data.map(p => [p.id, p])
                );

                this._data.set(map);
            },
            error: error => console.error("Fail for load all data",error)
        })

    } 

    public add(data: CreateProductRequest) {
        this.svProduct.creat(data).subscribe({
            next: (response) => {
                this._data.update(current => {
                    const newMap = new Map(current);
                    newMap.set(response.id, response);
                    return newMap;
                });
            }
        })
    }


    public update(id:string, data: UpdateProductRequest ) {
        this.svProduct.update(id,data).pipe(filter(data => data !== null)).subscribe({
            next: (response) => {
                this._data.update(current => {
                    const newMap = new Map(current);
                    newMap.set(response.id, response);
                    return newMap;
                })
            }
        })
    }

    public delete(id: string) {

        this.svProduct.delete(id).subscribe({
            next: (response) => {
                this._data.update(current => {
                    const newMap = new Map(current);
                    newMap.delete(response);
                    return newMap;
                });
            }
        })

    }

   






}