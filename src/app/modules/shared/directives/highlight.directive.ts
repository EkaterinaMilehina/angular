import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective implements AfterViewInit {
  @Input('appHighlight') creationDate!: Date;

  constructor(
    private readonly element: ElementRef,
    private readonly renderer: Renderer2
  ) {}

  public ngAfterViewInit(): void {
    const currentDate = new Date();
    const creationDate = new Date(this.creationDate);
    const fourteenDaysAgo = new Date(
      currentDate.getTime() - 14 * 24 * 60 * 60 * 1000
    );

    let borderColor: string | null = null;

    if (creationDate > currentDate) {
      borderColor = '#3b82f6';
    } else if (creationDate < currentDate && creationDate >= fourteenDaysAgo) {
      borderColor = '#22c55e';
    }

    if (borderColor) {
      this.renderer.setStyle(this.element.nativeElement, 'border', `2px solid ${borderColor}`);
    }
  }
}
