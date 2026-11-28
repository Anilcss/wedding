import { Component, signal } from '@angular/core';
import { IntroComponent } from './components/intro/intro.component';
import { HeroComponent } from './components/hero/hero.component';
import { CountdownComponent } from './components/countdown/countdown.component';
import { EventsComponent } from './components/events/events.component';
import { StoryComponent } from './components/story/story.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { VenueComponent } from './components/venue/venue.component';
import { RsvpComponent } from './components/rsvp/rsvp.component';
import { FooterComponent } from './components/footer/footer.component';
import { WEDDING_CONFIG } from './config/wedding.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    IntroComponent,
    HeroComponent,
    CountdownComponent,
    EventsComponent,
    StoryComponent,
    GalleryComponent,
    VenueComponent,
    RsvpComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly config = WEDDING_CONFIG;
  protected readonly introActive = signal(true);
  protected readonly musicPlaying = signal(false);
  protected readonly events = [this.config.reception, this.config.wedding];

  closeIntro(audio: HTMLAudioElement): void {
    void this.playMusic(audio);

    window.setTimeout(() => {
      this.introActive.set(false);
    }, 1800);
  }

  private async playMusic(audio: HTMLAudioElement): Promise<void> {
    try {
      await audio.play();
      this.musicPlaying.set(true);
    } catch {
      this.musicPlaying.set(false);
    }
  }

  async toggleMusic(audio: HTMLAudioElement): Promise<void> {
    if (this.musicPlaying()) {
      audio.pause();
      this.musicPlaying.set(false);
      return;
    }

    await this.playMusic(audio);
  }
}
