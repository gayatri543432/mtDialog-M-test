import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SppinerServiceService {
  private sppiner:BehaviorSubject<boolean>=new BehaviorSubject<boolean>(false)
  isloader$:Observable<boolean>=this.sppiner.asObservable()
  constructor() { }

  show(){
    this.sppiner.next(true)
  }

  hide(){
    this.sppiner.next(false)
  }
}
