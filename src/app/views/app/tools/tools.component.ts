import { Component } from '@angular/core';
import { SidebarToolsComponent } from '../../../composants/sidebar-tools/sidebar-tools.component';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from '../../../composants/topbar-tools/topbar-tools.component';

@Component({
  selector: 'app-tools',
  imports: [SidebarToolsComponent, RouterOutlet, TopbarComponent],
  templateUrl: './tools.component.html',
  styleUrl: './tools.component.css',
})
export class ToolsComponent {}
