import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutPage } from "./landing/layout/layout-page/layout-page";
import { LucideAngularComponent, LucideAngularModule, MessageCircle } from 'lucide-angular';

@Component({
  selector: 'app-root',
  imports: [LayoutPage, LucideAngularModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Baterias-Genesis');

  readonly MessageCircle = MessageCircle;
}
