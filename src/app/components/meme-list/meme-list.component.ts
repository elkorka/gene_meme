import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { Meme } from '../../models/meme';

@Component({
  selector: 'app-meme-list',
  templateUrl: './meme-list.component.html',
  styleUrl: './meme-list.component.css'
})
export class MemeListComponent {
  @Input() list!: Meme[];
  @Output() selectionMeme = new EventEmitter<Meme>();

  signalerSelection(memeSelectionner : Meme){
    this.selectionMeme.emit(memeSelectionner);
  }
}
