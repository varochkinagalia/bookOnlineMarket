import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileEnter } from './profile-enter';

describe('ProfileEnter', () => {
  let component: ProfileEnter;
  let fixture: ComponentFixture<ProfileEnter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileEnter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileEnter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
