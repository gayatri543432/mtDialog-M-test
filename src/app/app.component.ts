import { Component, inject } from '@angular/core';
import { SppinerServiceService } from './services/sppiner-service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'mtDialog-M-test';
  private _sService=inject(SppinerServiceService)
  isLoader=this._sService.isloader$
}
