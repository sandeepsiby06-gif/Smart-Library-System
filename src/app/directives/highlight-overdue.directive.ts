import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({ selector: '[appHighlightOverdue]', standalone: true })
export class HighlightOverdueDirective implements OnInit {
  @Input() appHighlightOverdue: Date | undefined;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    if (this.appHighlightOverdue && new Date(this.appHighlightOverdue) < new Date()) {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#ffebee');
      this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #f44336');
    }
  }
}
