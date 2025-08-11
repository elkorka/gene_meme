import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Meme } from '../../models/meme';
import { MemeViewerComponent } from '../meme-viewer/meme-viewer.component';

@Component({
  selector: 'app-meme-generator',
  templateUrl: './meme-generator.component.html',
  styleUrl: './meme-generator.component.css'
})
export class MemeGeneratorComponent {

    @Input() imageUrl !: String;
    @Input() topText !: String;
    @Input() bottomText !: String;

    @Output() ajout: EventEmitter<Meme> = new EventEmitter();

    @ViewChild('child') viewer!: MemeViewerComponent;


    signalerAjout(){
      const newMeme: Meme={
        imageUrl: this.imageUrl,
        topText: this.topText,
        bottomText: this.bottomText,
      };

      this.ajout.emit(newMeme);
    }
    saveMemo(){
      if (!this.viewer) {
        console.error('Pas de child');
        return;        
      }
      this.viewer.takeScreanShot();
    }
}
