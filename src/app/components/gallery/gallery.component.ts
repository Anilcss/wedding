import { Component, input, signal } from '@angular/core';
import { GalleryImage } from '../../models/wedding.models';

@Component({
  selector: 'app-gallery',
  standalone: true,
  template: `
    <section class="gallery" aria-labelledby="gallery-title">
      <div class="heading"><p>A GLIMPSE OF OUR DAYS</p><h2 id="gallery-title">Moments &amp; Memories</h2></div>
      <div class="gallery-grid">
        @for (image of images(); track image.src; let i = $index) {
          <button type="button" [class.tall]="i === 0 || i === 4" (click)="selected.set(image)" [attr.aria-label]="'Open ' + image.alt">
            <img [src]="image.src" [alt]="image.alt" loading="lazy" />
            <span>View memory</span>
          </button>
        }
      </div>
      @if (selected(); as image) {
        <div class="lightbox" role="dialog" aria-modal="true" [attr.aria-label]="image.alt" (click)="selected.set(null)">
          <button type="button" class="close" aria-label="Close gallery image" (click)="selected.set(null)">×</button>
          <img [src]="image.src" [alt]="image.alt" (click)="$event.stopPropagation()" />
        </div>
      }
    </section>
  `,
  styles:[`.gallery{padding:6rem max(1.25rem,calc((100% - 1100px)/2));background:#4a0717;color:#fff8e9}.heading{text-align:center;margin-bottom:3rem}.heading p{margin:0 0 .6rem;color:#d4af37;font:600 .72rem Georgia,serif;letter-spacing:.22em}.heading h2{margin:0;font:italic 400 clamp(2.2rem,6vw,4rem) Georgia,serif}.gallery-grid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:220px;gap:.75rem}.gallery-grid button{position:relative;overflow:hidden;padding:0;border:1px solid rgba(212,175,55,.55);background:#29160f;cursor:pointer}.gallery-grid button.tall{grid-row:span 2}.gallery-grid img{width:100%;height:100%;object-fit:cover;transition:transform .7s ease,opacity .4s}.gallery-grid button span{position:absolute;left:50%;bottom:1rem;transform:translate(-50%,12px);opacity:0;color:#fff8e9;font:600 .68rem Georgia,serif;text-transform:uppercase;letter-spacing:.12em;text-shadow:0 2px 8px #000;transition:.35s}.gallery-grid button:hover img{transform:scale(1.035);opacity:.82}.gallery-grid button:hover span{opacity:1;transform:translate(-50%,0)}.lightbox{position:fixed;z-index:200;inset:0;display:grid;place-items:center;padding:3rem;background:rgba(20,8,5,.94)}.lightbox img{max-width:min(900px,92vw);max-height:82vh;object-fit:contain;border:8px solid #d4af37;box-shadow:0 20px 60px #000}.close{position:absolute;top:1.25rem;right:1.25rem;width:44px;height:44px;border:1px solid #d4af37;border-radius:50%;background:#29160f;color:#fff8e9;font-size:1.8rem;cursor:pointer}@media(max-width:700px){.gallery{padding:4.5rem 1rem}.gallery-grid{grid-template-columns:repeat(2,1fr);grid-auto-rows:180px}.gallery-grid button.tall{grid-row:span 1}}`],
})
export class GalleryComponent { readonly images = input.required<GalleryImage[]>(); readonly selected = signal<GalleryImage | null>(null); }
