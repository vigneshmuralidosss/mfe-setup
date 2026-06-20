import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedUiService {
  commonData: string ="angular MFE"
  constructor() { }
}
