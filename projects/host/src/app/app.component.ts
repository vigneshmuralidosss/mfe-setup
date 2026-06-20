import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SharedUiService } from 'shared-ui'
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'host';
  sharedData = inject(SharedUiService)

  constructor(){
    this.sharedData.commonData = "React MFE"
  }
}
