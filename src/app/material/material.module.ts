import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button'
import { MatCardModule} from '@angular/material/card'
import { MatDividerModule} from '@angular/material/divider'
import { MatDialogModule} from '@angular/material/dialog'
import { MatProgressSpinnerModule} from '@angular/material/progress-spinner'
import { MatIconModule} from '@angular/material/icon'




@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  exports:[
    MatButtonModule,
    MatCardModule,
     MatProgressSpinnerModule,
    MatDividerModule,
    MatDialogModule,
    MatIconModule
   
  ]
})
export class MaterialModule { }
