import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BooksOfGenre } from './books-of-genre';

describe('BooksOfGenre', () => {
  let component: BooksOfGenre;
  let fixture: ComponentFixture<BooksOfGenre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BooksOfGenre]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BooksOfGenre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
