import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Toast } from './pages/dialog/toast/toast';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MaterialModule, Toast],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
