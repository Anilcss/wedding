import { Component, input } from '@angular/core';
import { WeddingEvent } from '../../models/wedding.models';

@Component({
  selector: 'app-events',
  standalone: true,
  template: `
    <section class="events" aria-labelledby="events-title">
      <div class="heading"><p>THE CELEBRATIONS</p><h2 id="events-title">Wedding Events</h2></div>
      <div class="event-grid">
        @for (event of events(); track event.title; let i = $index) {
          <article class="event-card">
            <div class="event-number">0{{ i + 1 }}</div>
            <p class="eyebrow">{{ i === 0 ? 'CELEBRATE WITH US' : 'THE AUSPICIOUS UNION' }}</p>
            <h3>{{ event.title }}</h3>
            <time [attr.datetime]="event.dateTime">{{ event.date }}</time>
            <div class="gold-line"></div>
            <p class="description">{{ event.description }}</p>
            <dl><div><dt>Time</dt><dd>{{ event.time }}</dd></div><div><dt>Venue</dt><dd>{{ event.venueName }}</dd></div></dl>
            <a [href]="event.mapsUrl" target="_blank" rel="noopener" aria-label="Open {{ event.title }} venue in maps">View location <span>↗</span></a>
          </article>
        }
      </div>
    </section>
  `,
  styles:[`.events{padding:6rem max(1.25rem,calc((100% - 1100px)/2));background:#29160f;color:#fff8e9}.heading{text-align:center;margin-bottom:3rem}.heading p{margin:0 0 .6rem;color:#d4af37;font:600 .72rem Georgia,serif;letter-spacing:.22em}.heading h2{margin:0;font:italic 400 clamp(2.2rem,6vw,4rem) Georgia,serif}.event-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.25rem}.event-card{position:relative;min-height:520px;padding:3.25rem 2.25rem 2.25rem;text-align:center;border:1px solid #b8954d;background:linear-gradient(145deg,rgba(74,7,23,.85),rgba(41,22,15,.98));box-shadow:inset 0 0 0 6px #29160f,inset 0 0 0 7px rgba(212,175,55,.32);transition:transform .35s ease,box-shadow .35s ease}.event-card:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 6px #29160f,inset 0 0 0 7px rgba(212,175,55,.55),0 18px 40px rgba(0,0,0,.18)}.event-number{position:absolute;top:1.2rem;right:1.5rem;color:rgba(212,175,55,.55);font:italic 400 1.2rem Georgia,serif}.eyebrow{color:#d4af37;font:600 .68rem Georgia,serif;letter-spacing:.16em}.event-card h3{text-transform:uppercase;margin:.7rem 0 .8rem;font:400 clamp(2rem,5vw,3.2rem) Georgia,serif}.event-card time{color:#d8bd67;font:400 1.15rem Georgia,serif}.gold-line{width:90px;height:1px;margin:1.6rem auto;background:#d4af37}.description{max-width:360px;margin:0 auto 1.6rem;color:#eadcc3;line-height:1.7}.event-card dl{margin:0 0 1.5rem}.event-card dl div{display:flex;justify-content:space-between;gap:1rem;padding:.7rem 0;border-bottom:1px solid rgba(212,175,55,.16)}.event-card dt{color:#d4af37;font-size:.68rem;text-transform:uppercase;letter-spacing:.12em}.event-card dd{margin:0;text-align:right}.event-card a{display:inline-flex;align-items:center;gap:.5rem;color:#fff8e9;font:600 .75rem Georgia,serif;text-decoration:none;text-transform:uppercase;letter-spacing:.08em;border-bottom:1px solid #d4af37;padding-bottom:.4rem}@media(max-width:700px){.events{padding:4.5rem 1rem}.event-grid{grid-template-columns:1fr}.event-card{min-height:480px;padding-inline:1.25rem}}`],
})
export class EventsComponent { readonly events = input.required<WeddingEvent[]>(); }
