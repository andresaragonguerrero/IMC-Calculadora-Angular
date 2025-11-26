import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImcInputBoard } from './imc-input-board';

describe('ImcInputBoard', () => {
  let component: ImcInputBoard;
  let fixture: ComponentFixture<ImcInputBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImcInputBoard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImcInputBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
