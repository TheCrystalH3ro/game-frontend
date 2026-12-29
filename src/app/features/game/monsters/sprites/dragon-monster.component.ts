import { Component } from "@angular/core";
import { SPRITE_STYLES } from "./sprite.styles";

@Component({
  styles: SPRITE_STYLES,
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <polygon points="18,22 8,6 26,16" fill="#e8ddc9" stroke="#1a1510" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="46,22 56,6 38,16" fill="#e8ddc9" stroke="#1a1510" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="28,15 32,7 36,15" fill="#3a6a3a" stroke="#1a1510" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M12 30 C12 20 22 14 32 14 C42 14 52 20 52 30 C52 38 46 44 44 50 L38 58 L32 54 L26 58 L20 50 C18 44 12 38 12 30 Z" fill="#4a8a4a" stroke="#1a1510" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="32" cy="40" rx="11" ry="8" fill="#5fa05f" stroke="#1a1510" stroke-width="1.5"/>
      <ellipse cx="28" cy="39" rx="1.8" ry="2.5" fill="#1a1510"/>
      <ellipse cx="36" cy="39" rx="1.8" ry="2.5" fill="#1a1510"/>
      <polygon points="15,27 27,30 25,34 16,32" fill="#f3d98b" stroke="#1a1510" stroke-width="1.2"/>
      <polygon points="49,27 37,30 39,34 48,32" fill="#f3d98b" stroke="#1a1510" stroke-width="1.2"/>
      <ellipse cx="22" cy="31" rx="1.3" ry="2.6" fill="#1a1510"/>
      <ellipse cx="42" cy="31" rx="1.3" ry="2.6" fill="#1a1510"/>
      <path d="M14 24 L28 28 M50 24 L36 28" stroke="#1a1510" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="26,46 28,53 30,46" fill="#f5f0e0" stroke="#1a1510" stroke-width="1"/>
      <polygon points="34,46 36,53 38,46" fill="#f5f0e0" stroke="#1a1510" stroke-width="1"/>
    </svg>
  `,
})
export class DragonMonsterComponent {}
