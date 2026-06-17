import { Component } from '@angular/core';
import { CoreService } from 'src/app/services/core.service';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';

@Component({
  selector: 'app-fitlayout',
  templateUrl: './fitlayout.component.html',
  styleUrls: [],
  imports: [RouterOutlet, MaterialModule, CommonModule],
})
export class FitLayoutComponent {
  private htmlElement!: HTMLHtmlElement;

  options!: any;

  constructor(private settings: CoreService) {
    this.htmlElement = document.querySelector('html')!;
    this.options = this.settings.getOptions();
  }


}
