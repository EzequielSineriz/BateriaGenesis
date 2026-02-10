import { Component } from '@angular/core';
import { LucideAngularModule, Truck, Activity,ShieldCheck} from 'lucide-angular';

@Component({
  selector: 'service-component',
  imports: [LucideAngularModule],
  templateUrl: './service-component.html',
  styleUrl: './service-component.css'
})
export class ServiceComponent {
   readonly Truck = Truck;
   readonly Activity = Activity;
  readonly ShieldCheck = ShieldCheck;
 }
