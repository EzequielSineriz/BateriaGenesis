import { Component } from '@angular/core';
import { LucideAngularModule, ShieldCheck } from 'lucide-angular';

@Component({
  selector: 'hero-component',
  imports: [LucideAngularModule],
  templateUrl: './hero-component.html',
  styleUrl: './hero-component.css'
})
export class HeroComponent {
  readonly ShieldCheck = ShieldCheck;
}
