import { Component } from '@angular/core';
import { Meme } from './models/meme';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
    image: String="https://imgflip.com/s/meme/Epic-Handshake.jpg";
    haut: String="Interpolation ou liaison de propriete";
    bas: String="Que faire";

    listeDeMemes: Meme []=[];
    
    ajouterMeme(meme: Meme){
      this.listeDeMemes.push(meme);
    }

    faireLaSelection(meme: Meme){
      this.image=meme.imageUrl;
      this.haut=meme.topText;
      this.bas=meme.bottomText;
    }
}
