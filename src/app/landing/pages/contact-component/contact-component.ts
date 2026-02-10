import { Component } from '@angular/core';
import { LucideAngularModule, MapPin, Clock,Instagram } from 'lucide-angular';

@Component({
  selector: 'contact-component',
  imports: [LucideAngularModule],
  templateUrl: './contact-component.html',
  styleUrl: './contact-component.css'
})
export class ContactComponent {
  readonly MapPin = MapPin;
  readonly Clock = Clock;
  readonly Instagram = Instagram;
 }
