import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class Highlight {

  constructor(private eleRef:ElementRef) {
    console.log("Highlight directive");
   
   }
   @HostListener('mouseenter')
    OnHover(){
       this.eleRef.nativeElement.style.color='red';
    }
   @HostListener('mouseleave')
    OnHoverLeave(){
       this.eleRef.nativeElement.style.color='black';
    }

}
