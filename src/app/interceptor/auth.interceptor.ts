import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SppinerServiceService } from '../services/sppiner-service.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor( private _sservice:SppinerServiceService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this._sservice.show()
    
    return next.handle(request)
      .pipe(
        finalize(()=>{
          this._sservice.hide()
        })
      )
  }
}
