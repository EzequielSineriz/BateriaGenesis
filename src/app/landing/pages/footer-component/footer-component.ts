import { Component } from '@angular/core';
import { LucideAngularModule, Instagram } from 'lucide-angular';

@Component({
  selector: 'footer-component',
  imports: [LucideAngularModule],
  templateUrl: './footer-component.html',
})
export class FooterComponent {
  readonly Instagram = Instagram;
}
