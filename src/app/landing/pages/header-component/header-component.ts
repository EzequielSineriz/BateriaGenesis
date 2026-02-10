import { Component } from '@angular/core';
import { LucideAngularModule, Menu, X, Phone } from 'lucide-angular';
@Component({
  selector: 'header-component',
  imports: [LucideAngularModule],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css'

})
export class HeaderComponent {readonly Menu = Menu;
  readonly X = X;
  readonly Phone = Phone;

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
 }
