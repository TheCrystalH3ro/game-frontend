import { Component } from "@angular/core";
import { SPRITE_STYLES } from "./sprite.styles";

@Component({
  styles: SPRITE_STYLES,
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#ece6d2" stroke-width="3" stroke-linecap="round">
        <path d="M16 47 Q32 40 48 47"/>
        <path d="M32 40 L32 61"/>
        <path d="M20 51 Q32 46 44 51"/>
        <path d="M22 56 Q32 52 42 56"/>
      </g>
      <ellipse cx="32" cy="24" rx="15" ry="14" fill="#ece6d2" stroke="#1a1510" stroke-width="2"/>
      <rect x="24" y="33" width="16" height="9" rx="2" fill="#ece6d2" stroke="#1a1510" stroke-width="2"/>
      <path d="M28 34 V42 M32 34 V42 M36 34 V42" stroke="#1a1510" stroke-width="1.5"/>
      <ellipse cx="26" cy="24" rx="4" ry="5" fill="#1a1510"/>
      <ellipse cx="38" cy="24" rx="4" ry="5" fill="#1a1510"/>
      <circle cx="26" cy="25" r="1.4" fill="#e05555"/>
      <circle cx="38" cy="25" r="1.4" fill="#e05555"/>
      <polygon points="32,28 30,33 34,33" fill="#1a1510"/>
    </svg>
  `,
})
export class SkeletonMonsterComponent {}
