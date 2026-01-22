import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment';
import { CreateProductRequest, Product, UpdateProductRequest } from '../Model/product.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  
  private readonly _api= `${environment.apiBaseUrl}/Product`;
  constructor(private http: HttpClient) {

  }

  
  public getAll():Observable<Product[]>{
    return this.http.get<Product[]>(`${this._api}/GetAllProducts`);
  }


  public getbyId(id:string):Observable<Product>{
    return this.http.get<Product>(`${this._api}/GetProductById/${id}`)
  }

  public creat(info: CreateProductRequest):Observable<Product>{
    return this.http.post<Product>(`${this._api}/CreateProduct`,info);
  }

  public update(id:string, info: UpdateProductRequest):Observable<Product>{
    return this.http.patch<Product>(`${this._api}/UpdateProduct/${id}`,info);
  }

  public delete(id:string):Observable<string>{
    return this.http.delete<string>(`${this._api}/DeleteProduct/${id}`)
  }





}
