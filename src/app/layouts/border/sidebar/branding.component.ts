import { Component } from '@angular/core';
import { CoreService } from '../../../services/core.service';
import { MaterialModule } from '../../../material.module';
@Component({
  selector: 'app-branding',
  imports: [MaterialModule],
  template: `
    <div class="logo v2">
      <div class="icon-box">
        <mat-icon>insights</mat-icon>
      </div>
      <span>WiRecon</span>
    </div>
`,
    styles: [` 
      .logo.v2 {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .icon-box {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: linear-gradient(135deg, #6366f1, #22d3ee);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .icon-box mat-icon {
        color: white;
        font-size: 20px;
      }

      .logo.v2 span {
        font-family: 'Inter', sans-serif;
        font-size: 28px;
        font-weight: 600;
        letter-spacing: 0.2px;
      }


    `]
})
export class BrandingComponent {
  options : any = null;
  constructor(private settings: CoreService) {
    this.options = this.settings.getOptions();
  }
}
