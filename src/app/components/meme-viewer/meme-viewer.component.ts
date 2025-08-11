import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { toPng } from 'html-to-image';

@Component({
  selector: 'app-meme-viewer',
  templateUrl: './meme-viewer.component.html',
  styleUrl: './meme-viewer.component.css'
})
export class MemeViewerComponent {
  @Input() imageUrl !: String;
  @Input() topText !: String;
  @Input() bottomText !: String;

  @ViewChild('screanContent') screanContent!: ElementRef;

  takeScreanShot(): void{
    //Tje verifier que l'element est non null 
    if (!this.screanContent) {
      console.error("Capture element is not yet availlable");
      return;
    }

    const noeux= this.screanContent.nativeElement;

    toPng(noeux)
      .then((dataUrl) => {
        //lien de telechargement
        const link= document.createElement('a');
        link.download = this.topText + '.png';
        link.href = dataUrl;
        link.click();
      })
      .catch((err) =>{
        console.error('Something went wrong!',err);
        
      })
  }

}
