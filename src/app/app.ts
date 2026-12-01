import { Component, signal } from '@angular/core';
import {RouterOutlet, RouterLink, RouterLinkActive} from '@angular/router';
import {Random} from './random/random';
import {List} from './list/list';
import {max} from 'rxjs';
import {FormsModule} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {MatToolbar} from '@angular/material/toolbar';
import {MatChipListbox, MatChipOption} from '@angular/material/chips';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, RouterLink, MatButtonModule,MatChipsModule, MatToolbarModule,MatToolbar, RouterLinkActive, MatChipListbox, MatChipOption],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('LAB J Damian Sobczuk');
  protected readonly max = max;
}
