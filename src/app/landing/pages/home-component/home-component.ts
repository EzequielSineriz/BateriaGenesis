import { Component } from '@angular/core';
import { HeaderComponent } from "../header-component/header-component";
import { HeroComponent } from "../hero-component/hero-component";
import { FactoryBannerComponent } from "../factory-banner-component/factory-banner-component";
import { PortfolioComponent } from "../portfolio-component/portfolio-component";
import { ServiceComponent } from "../service-component/service-component";
import { ContactComponent } from "../contact-component/contact-component";
import { FooterComponent } from '../footer-component/footer-component';

@Component({
  selector: 'app-home-component',
  imports: [HeaderComponent, HeroComponent, FactoryBannerComponent, PortfolioComponent, ServiceComponent, ContactComponent, FooterComponent],
  templateUrl: './home-component.html',
})
export class HomeComponent { }
