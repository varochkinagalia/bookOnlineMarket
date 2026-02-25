import { Component } from '@angular/core';
import { HeaderLogo } from '../header-logo/header-logo';
import { HeaderCatalog } from '../header-catalog/header-catalog';
import { HeaderSearch } from '../header-search/header-search';
import { HeaderActions } from '../header-actions/header-actions';

@Component({
  selector: 'app-header',
  imports: [HeaderLogo, HeaderCatalog, HeaderSearch, HeaderActions],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
}
