import { Component, inject } from '@angular/core';
import { ModalService } from '../../Services/modal.service';

@Component({
  selector: 'app-button-create',
  standalone: true,
  imports: [],
  templateUrl: './button-create.html',
  styleUrl: './button-create.css',
})
export class ButtonCreate {

  private svmodal = inject(ModalService);

  newProduct(){
    debugger
    this.svmodal.openForCreate()
  }


}
