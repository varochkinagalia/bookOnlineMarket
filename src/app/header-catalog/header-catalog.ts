import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Catalog } from '../catalog/catalog';

@Component({
  selector: 'app-header-catalog',
  imports: [],
  templateUrl: './header-catalog.html',
  styleUrl: './header-catalog.scss',
})
export class HeaderCatalog {
  private dialog = inject(MatDialog);

  openCatalog() {
    this.dialog.open(Catalog);
  }
}
