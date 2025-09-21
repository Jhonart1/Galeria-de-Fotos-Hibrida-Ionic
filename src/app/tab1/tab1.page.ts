import { Component } from '@angular/core';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import {IonicModule} from "@ionic/angular";
import { FotoService } from '../services/foto.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [ExploreContainerComponent, IonicModule, CommonModule],
})
export class Tab1Page {
  constructor(public fotoService: FotoService) {}

  addPhotoToGallery() {
    this.fotoService.addNewToGallery();
  }

  // cargar fotos guardadas al iniciar la página
  async ngOnInit() {
    await this.fotoService.loadSaved();
  }

}

