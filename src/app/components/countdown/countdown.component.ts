import { CommonModule } from '@angular/common';
import { Component, DestroyRef, input, OnInit, signal } from '@angular/core';

interface CountdownValue { days: number; hours: number; minutes: number; seconds: number; }

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="countdown-section" aria-labelledby="countdown-title">
      <p class="eyebrow">COUNTING THE MOMENTS</p>
        <h2 id="countdown-title">Countdown to the Wedding</h2>
      @if (arrived()) {
        <p class="celebration">Today, forever begins. Let the celebration start!</p>
      } @else {
        <div class="countdown" aria-live="polite">
          @for (unit of units(); track unit.label) {
            <div class="unit"><strong>{{ unit.value | number:'2.0' }}</strong><span>{{ unit.label }}</span></div>
          }
        </div>
      }
    </section>
  `,
  styles: [`
    :host{display:block}.countdown-section{padding:5.5rem 1.25rem;text-align:center;background:#fff8e9;color:#29160f;position:relative}.countdown-section:before{content:'';position:absolute;inset:12px;border:1px solid rgba(184,149,77,.6)}
    .eyebrow{margin:0 0 .7rem;color:#8a5b25;font:600 .72rem Georgia,serif;letter-spacing:.22em}.countdown-section h2{margin:0 0 2.2rem;font:italic 400 clamp(2rem,5vw,3.5rem) Georgia,serif}.countdown{position:relative;z-index:1;width:min(760px,100%);margin:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem}.unit{min-height:145px;display:flex;flex-direction:column;justify-content:center;border:1px solid #b8954d;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 4px #fff8e9}.unit strong{color:#4a0717;font:400 clamp(2.2rem,7vw,4.2rem) Georgia,serif}.unit span{margin-top:.5rem;color:#8a5b25;font:600 .68rem Georgia,serif;letter-spacing:.16em;text-transform:uppercase}.celebration{color:#4a0717;font:italic 400 1.5rem Georgia,serif}
    @media(max-width:600px){.countdown-section{padding:4.5rem 1rem}.countdown{gap:.35rem}.unit{min-height:105px}.unit strong{font-size:2.1rem}}
  `],
})
export class CountdownComponent implements OnInit {
  readonly target = input.required<string>();
  protected readonly arrived = signal(false);
  protected readonly units = signal<{ label: string; value: number }[]>([
    { label: 'Days', value: 0 }, { label: 'Hours', value: 0 }, { label: 'Minutes', value: 0 }, { label: 'Seconds', value: 0 },
  ]);

  constructor(private readonly destroyRef: DestroyRef) {}

  ngOnInit(): void {
    this.update();
    const timer = setInterval(() => this.update(), 1000);
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }

  private update(): void {
    const difference = new Date(this.target()).getTime() - Date.now();
    if (difference <= 0) {
      this.arrived.set(true);
      return;
    }
    const total = Math.floor(difference / 1000);
    const countdown: CountdownValue = {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60,
    };
    this.units.set([
      { label: 'Days', value: countdown.days }, { label: 'Hours', value: countdown.hours },
      { label: 'Minutes', value: countdown.minutes }, { label: 'Seconds', value: countdown.seconds },
    ]);
  }
}
