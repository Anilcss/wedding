import { Component, input } from '@angular/core';

interface StoryConfig { eyebrow: string; title: string; paragraphs: string[]; }

@Component({
  selector: 'app-story',
  standalone: true,
  template: `
    <section class="story" aria-labelledby="story-title">
      <div class="photos" aria-label="Couple photographs">
        <figure class="photo photo-main">
          <img src="/assets/anil.jpg" alt="Anil" />
          <figcaption>Anil</figcaption>
        </figure>
        <figure class="photo photo-small">
          <img src="/assets/sushmitha.jpg" alt="Sushmitha" />
          <figcaption>Sushmitha</figcaption>
        </figure>
      </div>
      <div class="story-copy">
        <p class="eyebrow">{{ story().eyebrow }}</p>
        <h2 id="story-title">{{ story().title }}</h2>
        @for (paragraph of story().paragraphs; track $index) { <p class="paragraph">{{ paragraph }}</p> }
        <div class="signature">Sushmitha <i>&</i> Anil</div>
      </div>
    </section>
  `,
  styles:[`.story{display:grid;grid-template-columns:minmax(280px,.95fr) 1fr;align-items:center;gap:clamp(2rem,7vw,6rem);padding:7rem max(1.25rem,calc((100% - 1100px)/2));background:#fff8e9;color:#29160f}.photos{position:relative;height:min(620px,65vw);min-height:440px}.photo{position:absolute;margin:0;border:10px solid #fff;box-shadow:0 16px 40px rgba(41,22,15,.16);background:linear-gradient(145deg,#4a0717,#29160f);display:grid;place-items:center;color:#d4af37;font:italic 400 1.1rem Georgia,serif}.photo:before{content:'';position:absolute;z-index:2;inset:12px;border:1px solid rgba(212,175,55,.55);pointer-events:none}.photo-main{left:0;top:0;width:58%;height:68%;transform:rotate(-2deg);overflow:hidden}.photo-main img{width:100%;height:100%;object-fit:cover;object-position:center 18%}.photo-main figcaption{position:absolute;z-index:3;left:.9rem;bottom:.7rem;padding:.35rem .6rem;background:rgba(41,22,15,.78);color:#fff8e9;font:600 .7rem Georgia,serif;text-transform:uppercase;letter-spacing:.12em}.photo-small{right:0;bottom:0;width:58%;height:68%;background:linear-gradient(145deg,#b8954d,#4a0717);transform:rotate(3deg)}.photo-small{overflow:hidden}.photo-small img{width:100%;height:100%;object-fit:cover;object-position:center 18%}.photo-small figcaption{position:absolute;z-index:3;left:.65rem;bottom:.55rem;padding:.28rem .5rem;background:rgba(41,22,15,.78);color:#fff8e9;font:600 .62rem Georgia,serif;text-transform:uppercase;letter-spacing:.1em}.photo-main,.photo-small{left:auto}.photo-main{left:0}.story-copy{max-width:520px}.eyebrow{color:#8a5b25;font:600 .72rem Georgia,serif;letter-spacing:.22em;text-transform:uppercase}.story-copy h2{margin:.7rem 0 1.5rem;font:italic 400 clamp(2.4rem,6vw,4.5rem)/1.05 Georgia,serif}.paragraph{font:400 1.05rem/1.85 Georgia,serif;color:#60483c}.signature{margin-top:2rem;color:#4a0717;font:italic 400 1.7rem Georgia,serif}.signature i{color:#b8954d}@media(max-width:700px){.story{grid-template-columns:1fr;padding:4.5rem 1.25rem}.photos{height:480px;max-width:520px;width:100%;margin:auto}.story-copy{text-align:center;margin:auto}}`],
})
export class StoryComponent { readonly story = input.required<StoryConfig>(); }
