import { Component } from "@angular/core";
import { SPRITE_STYLES } from "./sprite.styles";

@Component({
  styles: SPRITE_STYLES,
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M14 40 Q2 38 4 27 Q6 21 11 23" fill="none" stroke="#c9a0a0" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="30" cy="40" rx="18" ry="11" fill="#8c7b6b" stroke="#1a1510" stroke-width="2"/>
      <ellipse cx="22" cy="50" rx="4" ry="3" fill="#c9a0a0" stroke="#1a1510" stroke-width="1.5"/>
      <ellipse cx="38" cy="50" rx="4" ry="3" fill="#c9a0a0" stroke="#1a1510" stroke-width="1.5"/>
      <ellipse cx="47" cy="35" rx="10" ry="8" fill="#8c7b6b" stroke="#1a1510" stroke-width="2"/>
      <polygon points="53,31 63,36 53,40" fill="#8c7b6b" stroke="#1a1510" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="62" cy="36" r="2" fill="#e08a8a" stroke="#1a1510" stroke-width="1"/>
      <circle cx="43" cy="26" r="5" fill="#c9a0a0" stroke="#1a1510" stroke-width="2"/>
      <circle cx="50" cy="33" r="1.8" fill="#e05555"/>
      <rect x="56" y="39" width="2.2" height="4" fill="#f5f0e0" stroke="#1a1510" stroke-width="0.8"/>
      <path d="M56 36 L63 32 M56 37 L63 38" stroke="#1a1510" stroke-width="1" stroke-linecap="round"/>
    </svg>
  `,
})
export class RatMonsterComponent {}
