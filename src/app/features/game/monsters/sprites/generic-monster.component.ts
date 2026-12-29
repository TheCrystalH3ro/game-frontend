import { Component } from "@angular/core";
import { SPRITE_STYLES } from "./sprite.styles";

@Component({
  styles: SPRITE_STYLES,
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <polygon points="17,24 19,8 29,19" fill="#e8ddc9" stroke="#1a1510" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="47,24 45,8 35,19" fill="#e8ddc9" stroke="#1a1510" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 40 C10 24 20 16 32 16 C44 16 54 24 54 40 C54 50 46 56 32 56 C18 56 10 50 10 40 Z" fill="#8a3f6b" stroke="#1a1510" stroke-width="2"/>
      <circle cx="24" cy="34" r="5" fill="#f5f0e0" stroke="#1a1510" stroke-width="1.5"/>
      <circle cx="40" cy="34" r="5" fill="#f5f0e0" stroke="#1a1510" stroke-width="1.5"/>
      <circle cx="25" cy="35" r="2.2" fill="#1a1510"/>
      <circle cx="39" cy="35" r="2.2" fill="#1a1510"/>
      <path d="M17 28 L28 32 M47 28 L36 32" stroke="#1a1510" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M20 44 Q32 56 44 44 Q32 48 20 44 Z" fill="#2a0f1f" stroke="#1a1510" stroke-width="1.5" stroke-linejoin="round"/>
      <polygon points="26,46.4 28,50 30,46.6" fill="#f5f0e0"/>
      <polygon points="34,46.6 36,50 38,46.4" fill="#f5f0e0"/>
    </svg>
  `,
})
export class GenericMonsterComponent {}
