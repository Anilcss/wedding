import { Component, input } from '@angular/core';
import { WeddingEvent } from '../../models/wedding.models';

@Component({
  selector: 'app-venue',
  standalone: true,
  template: `
    <section class="venue" aria-labelledby="venue-title">
      <div class="heading"><p>ARRIVE WITH LOVE</p><h2 id="venue-title">Venue &amp; Directions</h2></div>
      <div class="venue-grid">
        @for (event of events(); track event.title) {
          <article>
            <p class="kicker">{{ event.title }}</p>
            @if (event.title === 'Wedding') {
              <p class="location-label">Wedding Venue</p>
            }
            <h3>{{ event.venueName }}</h3>
            <p class="address">{{ event.address }}</p>
            <a [href]="event.mapsUrl" target="_blank" rel="noopener" [attr.aria-label]="'Get directions to ' + event.venueName">Get Directions <span>→</span></a>
            @if (event.title === 'Wedding') {
              <div class="map-wrap">
                <iframe
                  title="Map showing Gate 9, Palace Grounds, Bengaluru"
                  src="https://www.google.com/maps?q=Gate+9,+Palace+Grounds,+Bengaluru,+Karnataka,+India&output=embed"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  allowfullscreen>
                </iframe>
              </div>
            }
          </article>
        }
      </div>
    </section>
  `,
  styles:[`.venue{padding:6rem max(1.25rem,calc((100% - 1100px)/2));background:#29160f;color:#fff8e9}.heading{text-align:center;margin-bottom:2.5rem}.heading p{margin:0 0 .6rem;color:#d4af37;font:600 .72rem Georgia,serif;letter-spacing:.22em}.heading h2{margin:0;font:italic 400 clamp(2.2rem,6vw,4rem) Georgia,serif}.venue-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.25rem}.venue-grid article{min-height:260px;padding:2.5rem;border:1px solid #b8954d;text-align:center;background:rgba(74,7,23,.45)}.kicker{color:#d4af37;text-transform:uppercase;font:600 .68rem Georgia,serif;letter-spacing:.16em}.location-label{display:inline-block;margin:.2rem 0 .7rem;padding:.45rem .75rem;border:1px solid rgba(212,175,55,.55);color:#d4af37;font:600 .68rem Georgia,serif;text-transform:uppercase;letter-spacing:.16em}.venue-grid h3{margin:.8rem 0;font:400 clamp(1.5rem,4vw,2.2rem) Georgia,serif}.address{min-height:52px;color:#eadcc3;line-height:1.6}.venue-grid a{display:inline-flex;gap:.7rem;align-items:center;margin-top:1rem;color:#fff8e9;text-decoration:none;border-bottom:1px solid #d4af37;padding:.5rem .2rem;font:600 .75rem Georgia,serif;text-transform:uppercase;letter-spacing:.08em}.map-wrap{height:260px;margin-top:1.75rem;padding:.35rem;border:1px solid #d4af37;background:#fff8e9}.map-wrap iframe{width:100%;height:100%;border:0}@media(max-width:700px){.venue{padding:4.5rem 1.25rem}.venue-grid{grid-template-columns:1fr}.venue-grid article{padding:2rem 1.25rem}.map-wrap{height:220px}}`],
})
export class VenueComponent { readonly events = input.required<WeddingEvent[]>(); }
