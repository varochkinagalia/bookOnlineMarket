import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileCart } from './profile-cart';

describe('ProfileCart', () => {
  let component: ProfileCart;
  let fixture: ComponentFixture<ProfileCart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileCart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileCart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
