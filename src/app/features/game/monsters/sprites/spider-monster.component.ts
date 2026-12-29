import { Component } from "@angular/core";
import { SPRITE_STYLES } from "./sprite.styles";

@Component({
  styles: SPRITE_STYLES,
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#2a2030" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M25 24 L12 14 L6 22"/>
        <path d="M24 28 L8 26 L3 34"/>
        <path d="M24 34 L8 40 L4 50"/>
        <path d="M26 44 L12 54 L10 60"/>
        <path d="M39 24 L52 14 L58 22"/>
        <path d="M40 28 L56 26 L61 34"/>
        <path d="M40 34 L56 40 L60 50"/>
        <path d="M38 44 L52 54 L54 60"/>
      </g>
      <ellipse cx="32" cy="40" rx="13" ry="15" fill="#3b2f3f" stroke="#1a1510" stroke-width="2"/>
      <path d="M32 33 L28 40 L32 47 L36 40 Z" fill="#c0392b"/>
      <circle cx="32" cy="20" r="8" fill="#4a3a50" stroke="#1a1510" stroke-width="2"/>
      <circle cx="29" cy="18" r="1.5" fill="#ff6b6b"/>
      <circle cx="35" cy="18" r="1.5" fill="#ff6b6b"/>
      <circle cx="30.5" cy="21.5" r="1.2" fill="#ff6b6b"/>
      <circle cx="33.5" cy="21.5" r="1.2" fill="#ff6b6b"/>
      <path d="M29 26 L28 30 M35 26 L36 30" stroke="#e8ddc9" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,
})
export class SpiderMonsterComponent {}
