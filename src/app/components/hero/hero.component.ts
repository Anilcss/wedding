import { Component, input } from '@angular/core';
import { WeddingConfig } from '../../models/wedding.models';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section class="hero" aria-labelledby="couple-title">
      <div class="petals" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
      <div class="ornament top">MANGALA MANGALA — KALYANA</div>
      <div class="mandap-flowers left" aria-hidden="true">✿ ✿ ✿</div>
      <div class="mandap-flowers right" aria-hidden="true">✿ ✿ ✿</div>
      <div class="hero-content">
        <p class="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
         <h1 id="couple-title"><span>{{ config().brideName }}</span><b>&</b><span>{{ config().groomName }}</span></h1>
        <div class="divider"><i></i></div>
        <p class="invitation">{{ config().invitationText }}</p>
        <p class="date">13 &amp; 14 <span>March</span> 2027</p>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .hero { min-height: 82vh; display: grid; place-items: center; position: relative; overflow: hidden; padding: 5rem 1.25rem; background: linear-gradient(rgba(41,22,15,.7), rgba(74,7,23,.84)), radial-gradient(circle at 50% 20%, #7d1d31, #29160f 72%); color: #fff8e9; }
    .hero:before { content:''; position:absolute; inset:12px; border:1px solid rgba(212,175,55,.58); box-shadow: inset 0 0 0 5px rgba(74,7,23,.5), inset 0 0 0 6px rgba(212,175,55,.3); }
    .ornament { position:absolute; top:2.5rem; color:#d4af37; font:600 .72rem Georgia,serif; letter-spacing:.16em; text-align:center; opacity:.9; }
    .mandap-flowers { position:absolute; z-index:2; bottom:1.5rem; color:#edb42f; font-size:1.15rem; writing-mode:vertical-rl; letter-spacing:.75rem; text-shadow:0 0 12px rgba(237,180,47,.35); }
    .mandap-flowers.left { left:1.2rem; }.mandap-flowers.right { right:1.2rem; }
    .hero-content { position:relative; z-index:2; max-width:1050px; text-align:center; }
    .eyebrow { margin:0 0 2rem; color:#d8bd67; font:600 .74rem Georgia,serif; letter-spacing:.24em; }
    h1 { margin:0; display:flex; flex-direction:column; align-items:center; color:#fff8e9; text-transform:uppercase; }
    h1 span { font:400 clamp(2.45rem,8vw,6.5rem)/.98 Georgia,serif; letter-spacing:.035em; text-shadow:0 4px 28px rgba(0,0,0,.25); }
    h1 b { margin:.25rem 0; color:#d4af37; font:italic 400 clamp(2.2rem,6vw,4.5rem) Georgia,serif; }
    .divider { width:min(460px,70%); height:1px; margin:2.2rem auto 1.8rem; background:linear-gradient(90deg,transparent,#d4af37,transparent); position:relative; }
    .divider i { position:absolute; left:50%; top:50%; width:10px; height:10px; border:1px solid #d4af37; background:#4a0717; transform:translate(-50%,-50%) rotate(45deg); }
    .invitation { max-width:650px; margin:0 auto 1.6rem; color:#f7edda; font:italic 400 clamp(1.1rem,3vw,1.45rem)/1.7 Georgia,serif; }
    .date { color:#d4af37; font:600 clamp(1.15rem,3vw,1.7rem) Georgia,serif; letter-spacing:.08em; }
    .date span { font-style:italic; font-weight:400; }
    .petals span { position:absolute; z-index:1; width:18px; height:28px; border-radius:100% 0 100% 0; background:#d25d65; opacity:.45; animation:float 9s ease-in-out infinite; }
    .petals span:nth-child(1){left:10%;top:18%;}.petals span:nth-child(2){left:22%;top:68%;animation-delay:-3s}.petals span:nth-child(3){right:12%;top:28%;animation-delay:-5s}.petals span:nth-child(4){right:25%;top:76%;animation-delay:-7s}.petals span:nth-child(5){left:50%;top:12%;animation-delay:-2s}
    @keyframes float {50%{transform:translate(18px,28px) rotate(120deg)}}
    @media (max-width:600px){.hero{min-height:72vh}.ornament{max-width:70%;line-height:2;}.eyebrow{margin-bottom:1.5rem}.date{margin-top:.7rem}}
    @media (prefers-reduced-motion:reduce){.petals span{animation:none}}
  `],
})
export class HeroComponent { readonly config = input.required<WeddingConfig>(); }
