import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appCopyrightDirective]'
})
export class CopyrightDirective {

  constructor(el: ElementRef) {

    const currentYear = new Date().getFullYear();
    const tartgetEl: HTMLElement = el.nativeElement;
    tartgetEl.classList.add('copyright');
    tartgetEl.textContent = `Copyright ${currentYear}. Todos los derechos reservados. `;
   }

}
