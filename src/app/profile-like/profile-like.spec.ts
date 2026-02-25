import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileLike } from './profile-like';

describe('ProfileLike', () => {
  let component: ProfileLike;
  let fixture: ComponentFixture<ProfileLike>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileLike]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileLike);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
