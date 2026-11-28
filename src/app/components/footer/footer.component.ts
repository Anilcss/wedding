import { Component, input } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer>
      <div class="ornament">SHUBHA MANGALA MANGALA</div>
      <p>With love and blessings,</p>
      <h2>{{ groomShort }} <i>&amp;</i> {{ brideShort }}</h2>
      <small>13 &amp; 14 March 2027</small>
    </footer>
  `,
  styles:[`footer{padding:4.5rem 1.25rem 3.5rem;text-align:center;color:#fff8e9;background:linear-gradient(#29160f,#1e0e09)}.ornament{color:#d4af37;margin-bottom:1.5rem}footer p{margin:0 0 .7rem;color:#d8bd67;font:italic 400 1.05rem Georgia,serif}footer h2{margin:0;font:400 clamp(2rem,6vw,3.7rem) Georgia,serif}footer h2 i{color:#d4af37}footer small{display:block;margin-top:1.2rem;color:#b8954d;letter-spacing:.12em}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}`],
})
export class FooterComponent {
  readonly groom = input.required<string>();
  readonly bride = input.required<string>();
  protected get groomShort(): string { return this.groom().split(' ')[0]; }
  protected get brideShort(): string { return this.bride().split(' ')[0]; }
}
