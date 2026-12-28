import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LogoComponent } from '../composants/logo/logo.component';

@Component({
  selector: 'app-views',
  imports: [RouterOutlet],
  templateUrl: './views.component.html',
  styleUrl: './views.component.css'
})
export class ViewsComponent {

}
