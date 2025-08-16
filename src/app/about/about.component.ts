import { AfterViewInit, Component } from '@angular/core';
import hljs from 'highlight.js';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements AfterViewInit 
{
  // Team Members Data
  teamMembers = [
    {
      name: 'Dhairyasheel Shinde',
      image: '../../assets/image/Ds.jpg'
    },
    {
      name: 'Aditi Desai',
      image: '../../assets/image/Aditi.jpg'
    },
    {
      name: 'Sakshi Naik',
      image: '../../assets/image/sakshi.jpg'
    },
    {
      name: 'Shreya Patil',
      image: '../../assets/image/Shreya.jpg'
    },
    {
      name: 'Digvijay Pawar',
      image: '../../assets/image/Digvijay.jpg'
    }
  ];

  
  
    ngAfterViewInit() {
      document.querySelectorAll('pre code').forEach((block) => {
        hljs.highlightElement(block as HTMLElement);
      });
    }
  
}
