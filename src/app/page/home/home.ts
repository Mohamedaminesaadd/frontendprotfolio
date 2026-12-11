import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Chat } from '../../shared/chat/chat';

/**
 * Hero: who I am (photo, availability, name, focus, calls to action)
 * next to the live AI assistant — the same chat as /chat, embedded.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Chat],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}
