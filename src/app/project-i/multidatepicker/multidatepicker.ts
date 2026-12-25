import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { DatePipe } from '@angular/common';

interface CalendarDay {
  date: Date;
  key: string;
  selected: boolean;
}

@Component({
  imports: [DatePipe],
  standalone: true,
  selector: 'app-multidatepicker',
  styleUrl: './multidatepicker.css',
  templateUrl: './multidatepicker.html',
})
export class Multidatepicker {
  private readonly hostElement = inject(ElementRef<HTMLElement>);
  readonly weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  displayedMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  selectedDates: Date[] = [];
  isOpen = false;

  get selectedDateLabel(): string {
    if (this.selectedDates.length === 0) {
      return 'Choose dates';
    }

    const formatter = new Intl.DateTimeFormat('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    });

    return [...this.selectedDates]
      .sort((a, b) => a.getTime() - b.getTime())
      .map((date) => formatter.format(date))
      .join(', ');
  }

  get leadingDays(): number[] {
    return Array.from({ length: this.displayedMonth.getDay() });
  }

  get calendarDays(): CalendarDay[] {
    const year = this.displayedMonth.getFullYear();
    const month = this.displayedMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return Array.from({ length: daysInMonth }, (_, index) => {
      const date = new Date(year, month, index + 1);
      const key = this.dateKey(date);

      return {
        date,
        key,
        selected: this.selectedDates.some(
          (selectedDate) => this.dateKey(selectedDate) === key,
        ),
      };
    });
  }

  get monthLabel(): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    }).format(this.displayedMonth);
  }

  changeMonth(amount: number): void {
    this.displayedMonth = new Date(
      this.displayedMonth.getFullYear(),
      this.displayedMonth.getMonth() + amount,
      1,
    );
  }

  toggleDate(date: Date): void {
    const key = this.dateKey(date);
    const selectedIndex = this.selectedDates.findIndex(
      (selectedDate) => this.dateKey(selectedDate) === key,
    );

    if (selectedIndex === -1) {
      this.selectedDates = [...this.selectedDates, date];
    } else {
      this.selectedDates = this.selectedDates.filter(
        (selectedDate) => this.dateKey(selectedDate) !== key,
      );
    }
  }

  clearDates(): void {
    this.selectedDates = [];
  }

  closeCalendar(): void {
    this.isOpen = false;
  }

  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: MouseEvent): void {
    if (!this.isInsideComponent(event.target)) {
      this.closeCalendar();
    }
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    this.closeCalendar();
  }

  private isInsideComponent(target: EventTarget | null): boolean {
    return target instanceof Node && this.elementContains(target);
  }

  private elementContains(target: Node): boolean {
    return this.hostElement.nativeElement.contains(target);
  }

  private dateKey(date: Date): string {
    return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  }
}
