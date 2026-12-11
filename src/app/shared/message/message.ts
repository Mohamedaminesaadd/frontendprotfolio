import {
  Component,
  Input
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Message } from '../../models/chat.model';
import { renderMarkdown } from './markdown';


@Component({
  selector: 'app-message',
  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './message.html',
  styleUrls: ['./message.css']
})
export class MessageComponent {

  private _message!: Message;

  /** Assistant answers rendered from Markdown (escaped, then sanitized by Angular). */
  html = '';

  @Input()
  set message(value: Message) {
    this._message = value;
    this.html = value?.sender === 'ai' ? renderMarkdown(value.content ?? '') : '';
  }

  get message(): Message {
    return this._message;
  }

}
