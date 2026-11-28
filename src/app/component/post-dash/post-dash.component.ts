import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { PostServiceService } from 'src/app/services/post-service.service';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-dash',
  templateUrl: './post-dash.component.html',
  styleUrls: ['./post-dash.component.scss']
})
export class PostDashComponent implements OnInit {
  postArr:Ipost[]=[]
  constructor(private _pservice:PostServiceService,
    private _matDialog:MatDialog
  ) { }
  
  ngOnInit(): void {
    this._pservice.fetchPost()
      .subscribe({
        next:res=>{
          this.postArr=res
        },
        error:err=>{
          console.log(err)
        }
      })
  }

  onAdd(){
    let config=new MatDialogConfig()
    config.width='500px'
    config.data=null
    config.disableClose=true
    this._matDialog.open(PostFormComponent,config)
      .afterClosed()
        .subscribe(data=>{
          if(data){
            this.postArr.unshift(data)
          }
        })
  }

  onDelete(id:string){
    let getIndex=this.postArr.findIndex(p=>p.id === id)
    this.postArr.splice(getIndex,1)
  }
}
