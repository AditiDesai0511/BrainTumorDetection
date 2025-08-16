import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit {
  quotes: string[] = [
    "The brain is wider than the sky. – Emily Dickinson",
    "Your brain is your greatest asset. Train it well.",
    "What we think, we become. – Buddha",
    "Knowledge is power, but imagination makes it infinite.",
    "A healthy brain leads to a healthy life."
  ];

  currentQuoteIndex = 0;
  currentQuote = this.quotes[0];

  constructor(@Inject(PLATFORM_ID) private platformId: any) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) { // Ensures this runs only on the client
      this.changeQuote();
    }
  }


  changeQuote() {
    setInterval(() => {
      const quoteElement = document.querySelector('.quote');
      if (quoteElement) {
        quoteElement.classList.add('fade-out'); // Start fade-out effect

        setTimeout(() => {
          this.currentQuoteIndex = (this.currentQuoteIndex + 1) % this.quotes.length;
          this.currentQuote = this.quotes[this.currentQuoteIndex];
          quoteElement.classList.remove('fade-out'); // Fade back in
        }, 1000); // Wait for fade-out animation (1s)
      }
    }, 4000); // Change quote every 4 seconds
  }
}