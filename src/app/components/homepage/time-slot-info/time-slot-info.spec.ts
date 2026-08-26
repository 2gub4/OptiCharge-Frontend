import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimeSlotInfo } from './time-slot-info';

describe('TimeSlotInfo', () => {
  let component: TimeSlotInfo;
  let fixture: ComponentFixture<TimeSlotInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeSlotInfo],
    }).compileComponents();

    fixture = TestBed.createComponent(TimeSlotInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
