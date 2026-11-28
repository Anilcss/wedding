import { Component, input } from '@angular/core';

interface StoryConfig { eyebrow: string; title: string; paragraphs: string[]; }

@Component({
  selector: 'app-story',
  standalone: true,
  template: `
    <section class="story" aria-labelledby="story-title">
      <div class="photos" aria-label="Couple photo placeholders">
        <div class="photo photo-main"><span>ANIL</span></div>
        <div class="photo photo-small"><span>SUSHMITHA</span></div>
      </div>
      <div class="story-copy">
        <p class="eyebrow">{{ story().eyebrow }}</p>
        <h2 id="story-title">{{ story().title }}</h2>
        @for (paragraph of story().paragraphs; track $index) { <p class="paragraph">{{ paragraph }}</p> }
        <div class="signature">Anil <i>&</i> Sushmitha</div>
      </div>
    </section>
  `,
  styles:[`.story{display:grid;grid-template-columns:minmax(280px,.95fr) 1fr;align-items:center;gap:clamp(2rem,7vw,6rem);padding:7rem max(1.25rem,calc((100% - 1100px)/2));background:#fff8e9;color:#29160f}.photos{position:relative;height:min(620px,65vw);min-height:440px}.photo{position:absolute;border:10px solid #fff;box-shadow:0 16px 40px rgba(41,22,15,.16);background:linear-gradient(145deg,#4a0717,#29160f);display:grid;place-items:center;color:#d4af37;font:italic 400 1.1rem Georgia,serif}.photo:before{content:'';position:absolute;inset:12px;border:1px solid rgba(212,175,55,.55)}.photo span{position:relative}.photo-main{left:0;top:0;width:68%;height:82%;transform:rotate(-2deg)}.photo-main:after{content:'A promise for forever';position:absolute;bottom:-54px;left:10%;color:#29160f;font:italic 400 1.1rem Georgia,serif}.photo-small{right:0;bottom:0;width:48%;height:50%;background:linear-gradient(145deg,#b8954d,#4a0717);transform:rotate(3deg)}.story-copy{max-width:520px}.eyebrow{color:#8a5b25;font:600 .72rem Georgia,serif;letter-spacing:.22em;text-transform:uppercase}.story-copy h2{margin:.7rem 0 1.5rem;font:italic 400 clamp(2.4rem,6vw,4.5rem)/1.05 Georgia,serif}.paragraph{font:400 1.05rem/1.85 Georgia,serif;color:#60483c}.signature{margin-top:2rem;color:#4a0717;font:italic 400 1.7rem Georgia,serif}.signature i{color:#b8954d}@media(max-width:700px){.story{grid-template-columns:1fr;padding:4.5rem 1.25rem}.photos{height:480px;max-width:520px;width:100%;margin:auto}.story-copy{text-align:center;margin:auto}}`],
})
export class StoryComponent { readonly story = input.required<StoryConfig>(); }
