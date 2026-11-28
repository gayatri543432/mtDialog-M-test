import { Component, Inject,  OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { PostServiceService } from 'src/app/services/post-service.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  postForm!:FormGroup
  editPost!:Ipost
  isInEditMode:boolean=false
  userIds=[1,2,3,4,5,6,7,8,9,10]
  constructor(private _pservice:PostServiceService,
    private _matDialogRef:MatDialogRef<PostFormComponent>,
    @Inject(MAT_DIALOG_DATA) data:Ipost
  ) { 
    this.postsForm()
    if(data){
       
      this.isInEditMode=true
      this.editPost=data
      this.postForm.patchValue(this.editPost)
    }
  }

  ngOnInit(): void {
   
  }

  postsForm(){
    this.postForm=new FormGroup({
      title:new FormControl(null,[Validators.required,Validators.minLength(3)]),
      body:new FormControl(null,[Validators.required,Validators.minLength(5)]),
      userId:new FormControl(5,Validators.required)
    })
  }

  onSubmit(){
    if(this.postForm.invalid){
      this.postForm.markAllAsTouched()
    }else{
      let post=this.postForm.value
      this._pservice.createPost(post)
        .subscribe({
          next:res=>{
            post.id=res.data._id
            this._matDialogRef.close(post)
          }
        })

    }
  }

  onUpdate(){
    if(this.postForm.invalid){
      this.postForm.markAllAsTouched()
    }
    else{
      let updatePost={
        ...this.postForm.value,
       id: this.editPost.id
      }
      this._pservice.updatePost(updatePost)
        .subscribe({
          next:res=>{
            this._matDialogRef.close(updatePost)
          },
          error:err=>{
            console.log(err)
          }
        })
    }
  }
}
