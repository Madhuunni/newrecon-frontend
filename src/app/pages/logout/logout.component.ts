import { Component, ViewEncapsulation } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';

@Component({
  selector: 'app-logout',
  imports: [
    MaterialModule
  ],
  templateUrl: './logout.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class LogoutComponent {

  constructor() {
  }

  ngOnInit(): void {
    localStorage.removeItem('access_token');
  }

}