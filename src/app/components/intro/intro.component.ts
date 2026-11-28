import { Component, EventEmitter, Output, signal } from '@angular/core';

@Component({
  selector: 'app-intro',
  standalone: true,
  template: `
    @if (!closed()) {
      <section class="intro" [class.opening]="opening()" aria-label="Wedding invitation entrance">
        <div class="palace-glow"></div>
        <div class="particles" aria-hidden="true">
          @for (particle of particles; track $index) { <span [style.--i]="$index"></span> }
        </div>
        <div class="invitation-mark">
          <div class="flourish">SRI</div>
          <p>MANGALA KALYANA</p>
          <h1>Sushmitha <i>&</i> Anil</h1>
        </div>
        <div class="doors" aria-hidden="true">
          <div class="door door-left"><div class="panel"><span>✦</span></div></div>
          <div class="door door-right"><div class="panel"><span>✦</span></div></div>
        </div>
        <div class="intro-actions">
          <button class="open-button" type="button" (click)="openInvitation()">Open Wedding Invitation</button>
          <button class="skip-button" type="button" (click)="skipIntro()">Skip intro</button>
        </div>
      </section>
    }
  `,
  styles: [`
    :host { position: fixed; inset: 0; z-index: 100; }
    .intro { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(circle at 50% 42%, #7a1728 0, #4a0717 48%, #29160f 100%); color: #fff8e9; }
    .palace-glow { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, transparent 0 8%, rgba(212,175,55,.025) 8.2% 8.35%), radial-gradient(circle, transparent 0 44%, rgba(0,0,0,.38) 100%); }
    .invitation-mark { position: absolute; z-index: 1; top: 14%; left: 50%; width: min(88%, 600px); transform: translateX(-50%); text-align: center; transition: opacity .8s ease .5s; }
    .flourish { color: #d4af37; font-size: 2.5rem; }
    .invitation-mark p { margin: .5rem 0 1rem; font: 600 .72rem/1.2 Georgia, serif; letter-spacing: .28em; color: #d8b95d; }
    .invitation-mark h1 { margin: 0; font: italic 400 clamp(2rem, 7vw, 4.5rem)/1.05 Georgia, serif; color: #fff8e9; text-shadow: 0 3px 18px rgba(212,175,55,.25); }
    .invitation-mark i { color: #d4af37; }
    .doors { position: absolute; z-index: 3; bottom: 0; left: 50%; width: min(560px, 92vw); height: 58%; transform: translateX(-50%); perspective: 1200px; }
    .door { position: absolute; bottom: 0; width: 50.2%; height: 100%; background: linear-gradient(90deg, #32160f, #5b241a 48%, #32160f); border: 7px solid #b8954d; box-shadow: inset 0 0 0 3px #4a0717, inset 0 0 28px #120805, 0 12px 35px rgba(0,0,0,.55); transition: transform 1.8s cubic-bezier(.65,.05,.36,1); }
    .door-left { left: 0; transform-origin: left center; border-right: 2px solid #d4af37; }
    .door-right { right: 0; transform-origin: right center; border-left: 2px solid #d4af37; }
    .opening .door-left { animation: open-door-left 1.8s cubic-bezier(.65,.05,.36,1) forwards; }
    .opening .door-right { animation: open-door-right 1.8s cubic-bezier(.65,.05,.36,1) forwards; }
    .door { will-change: transform; backface-visibility: hidden; }
    @keyframes open-door-left { 0% { transform: perspective(1200px) rotateY(0deg) translateX(0); } 100% { transform: perspective(1200px) rotateY(-112deg) translateX(-8%); } }
    @keyframes open-door-right { 0% { transform: perspective(1200px) rotateY(0deg) translateX(0); } 100% { transform: perspective(1200px) rotateY(112deg) translateX(8%); } }
    .panel { position: absolute; inset: 9%; border: 2px solid #d4af37; box-shadow: inset 0 0 0 8px rgba(74,7,23,.55), inset 0 0 0 10px rgba(212,175,55,.5); display: grid; place-items: center; }
    .panel:before, .panel:after { content: ''; position: absolute; width: 70%; aspect-ratio: 1; border: 1px solid rgba(212,175,55,.8); transform: rotate(45deg); }
    .panel:after { width: 42%; }
    .panel span { z-index: 2; color: #d4af37; }
    .intro-actions { position: absolute; z-index: 5; bottom: 7%; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: .8rem; transition: opacity .5s; }
    .open-button { min-width: 250px; min-height: 48px; border: 1px solid #d4af37; background: rgba(74,7,23,.92); color: #fff8e9; padding: .8rem 1.4rem; font: 600 .78rem Georgia, serif; letter-spacing: .08em; cursor: pointer; box-shadow: 0 0 24px rgba(212,175,55,.18); }
    .skip-button { border: 0; background: transparent; color: rgba(255,248,233,.72); text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }
    .opening .invitation-mark { opacity: 0; }
    .opening .intro-actions { opacity: 0; pointer-events: none; }
    .particles span { position: absolute; z-index: 4; bottom: -20px; left: calc((var(--i) * 5.7%) + 2%); width: 4px; aspect-ratio: 1; border-radius: 50%; background: #d4af37; box-shadow: 0 0 9px #d4af37; animation: rise calc(5s + var(--i)*.12s) linear infinite; animation-delay: calc(var(--i)*-.3s); }
    @keyframes rise { to { transform: translate3d(30px,-105vh,0); opacity: 0; } }
    @media (max-height: 650px) { .invitation-mark { top: 8%; } .doors { height: 52%; } }
    @media (prefers-reduced-motion: reduce) { .door, .particles span { transition: none; animation: none; } }
  `],
})
export class IntroComponent {
  @Output() entered = new EventEmitter<void>();
  protected readonly opening = signal(false);
  protected readonly closed = signal(false);
  protected readonly particles = Array.from({ length: 18 });

  openInvitation(): void {
    requestAnimationFrame(() => {
      this.opening.set(true);
      this.entered.emit();
    });
    window.setTimeout(() => { this.closed.set(true); }, 1800);
  }

  skipIntro(): void {
    this.closed.set(true);
    this.entered.emit();
  }
}
