import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rsvp',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="rsvp" aria-labelledby="rsvp-title">
      <div class="rsvp-copy"><p>PLEASE RESPOND</p><h2 id="rsvp-title">Reserve Your Blessings</h2><span>Kindly let us know whether you will join our celebration.</span></div>
      <form (ngSubmit)="prepareWhatsApp()">
        <label>Guest name<input [(ngModel)]="guestName" name="guestName" required autocomplete="name" placeholder="Your full name" /></label>
        <label>Number of guests<select [(ngModel)]="guestCount" name="guestCount"><option [ngValue]="1">1 guest</option><option [ngValue]="2">2 guests</option><option [ngValue]="3">3 guests</option><option [ngValue]="4">4 guests</option><option [ngValue]="5">5 guests</option></select></label>
        <fieldset><legend>Will you attend?</legend><div class="choices"><label><input type="radio" [(ngModel)]="attendance" name="attendance" value="Attending" /> Attending</label><label><input type="radio" [(ngModel)]="attendance" name="attendance" value="Not attending" /> Not attending</label></div></fieldset>
        <label>Your wishes<textarea [(ngModel)]="message" name="message" rows="4" placeholder="Share a note for the couple"></textarea></label>
        <button type="submit" [disabled]="!guestName.trim()">Send RSVP on WhatsApp <span>↗</span></button>
        @if (whatsAppUrl()) { <a class="share-link" [href]="whatsAppUrl()" target="_blank" rel="noopener">Open WhatsApp with prefilled RSVP</a> }
        <small>This form does not store or transmit your response until you open WhatsApp.</small>
      </form>
    </section>
  `,
  styles:[`.rsvp{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(2rem,7vw,6rem);padding:6rem max(1.25rem,calc((100% - 1100px)/2));background:#fff8e9;color:#29160f}.rsvp-copy{align-self:center}.rsvp-copy>p{color:#8a5b25;font:600 .72rem Georgia,serif;letter-spacing:.22em}.rsvp-copy h2{margin:.7rem 0 1.2rem;font:italic 400 clamp(2.4rem,6vw,4.4rem)/1.05 Georgia,serif}.rsvp-copy span{color:#60483c;line-height:1.7}.rsvp form{display:grid;gap:1.15rem;padding:2.25rem;border:1px solid #b8954d;box-shadow:inset 0 0 0 5px #fff,inset 0 0 0 6px rgba(184,149,77,.35)}.rsvp label{display:grid;gap:.45rem;color:#60483c;font:600 .72rem Georgia,serif;letter-spacing:.04em}.rsvp input,.rsvp select,.rsvp textarea{width:100%;box-sizing:border-box;border:0;border-bottom:1px solid #b8954d;background:transparent;padding:.8rem .1rem;color:#29160f;font:400 1rem Georgia,serif;outline:none}.rsvp input:focus,.rsvp select:focus,.rsvp textarea:focus{border-bottom-width:2px;border-bottom-color:#4a0717}.rsvp fieldset{border:0;padding:0;margin:.3rem 0}.rsvp legend{margin-bottom:.7rem;color:#60483c;font:600 .72rem Georgia,serif}.choices{display:flex;gap:1.25rem}.choices label{display:flex;align-items:center;gap:.45rem}.choices input{width:auto}.rsvp button{min-height:50px;border:1px solid #d4af37;background:#4a0717;color:#fff8e9;font:600 .78rem Georgia,serif;text-transform:uppercase;letter-spacing:.08em;cursor:pointer}.rsvp button:disabled{opacity:.45;cursor:not-allowed}.share-link{color:#4a0717;text-align:center}.rsvp small{color:#8b7a68;text-align:center}@media(max-width:700px){.rsvp{grid-template-columns:1fr;padding:4.5rem 1.25rem}.rsvp-copy{text-align:center}.rsvp form{padding:1.5rem 1.25rem}.choices{flex-direction:column}}`],
})
export class RsvpComponent {
  readonly whatsappNumber = input.required<string>();
  guestName = '';
  guestCount = 1;
  attendance = 'Attending';
  message = '';
  readonly whatsAppUrl = signal('');

  prepareWhatsApp(): void {
    const response = `Wedding RSVP: ${this.guestName}\nNumber of guests: ${this.guestCount}\nAttendance: ${this.attendance}\nWishes: ${this.message || 'With love and blessings'}`;
    const encoded = encodeURIComponent(response);
    const number = this.whatsappNumber().replace(/\D/g, '');
    this.whatsAppUrl.set(number ? `https://wa.me/${number}?text=${encoded}` : `https://wa.me/?text=${encoded}`);
  }
}
