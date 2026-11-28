import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { PostServiceService } from 'src/app/services/post-service.service';
import { PostFormComponent } from '../post-form/post-form.component';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() posts!:Ipost
  @Output() emitremove:EventEmitter<string>=new EventEmitter<string>()
  constructor( private _pservice:PostServiceService,
    private _matDialog:MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEdit(){
    let config =new MatDialogConfig()
    config.width='500px'
    config.data=this.posts
    config.disableClose=true

    this._matDialog.open(PostFormComponent,config)
      .afterClosed()
        .subscribe(data=>{
          this.posts=data
        })
  }

  onRemove(){
    let config=new MatDialogConfig()
    console.log(this.posts.id)
    config.data=`Are you Sure you Want to remove Post with ID ${this.posts.id}`
    config.width='500px'
    config.disableClose=true
    this._matDialog.open(GetConfirmComponent,config
  )
    .afterClosed()
      .pipe(
        filter(data=> !!data),
        switchMap(()=>{
          return this._pservice.removePost(this.posts.id)
        })
      )
      .subscribe({
        next:res=>{
          this.emitremove.emit(this.posts.id)

        },
        error:err=>{
          console.log(err)
        }
      })
  }

}
