import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TextResult } from './text-result';

describe('TextResult', () => {
  let component: TextResult;
  let fixture: ComponentFixture<TextResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextResult],
    }).compileComponents();

    fixture = TestBed.createComponent(TextResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
