import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Iposts } from 'src/app/shared/models/posts';
import { PostService } from 'src/app/shared/service/post.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  postForm !: FormGroup
  isInEditMode : boolean = false
  editId !: string

  userIdArr : Array<number> = [1,2,3,4,5,6,7,8]

  constructor(
    private _postService : PostService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }

  createForm(){
    this.postForm = new FormGroup({
      title : new FormControl(null,[Validators.required]),
      content : new FormControl(null,[Validators.required]),
      userId : new FormControl(null,[Validators.required])
    })
  }

  get f(){
    return this.postForm.controls
  }

  onSubmit(){
    if(this.postForm.value){
      let obj = this.postForm.value
      console.log(obj);

      this._postService.createCard(obj).subscribe({
        next :data => {
          console.log(data);
          this.postForm.reset()

          this._postService.setnewPost({...obj,id : data.name})
        }
      })
    }
  }


  patchData(){
    this._postService.editPostObs$.subscribe(res => {
      if(res){
        this.postForm.patchValue(res)
        this.isInEditMode = true
        this.editId = res.id
      }
    })
  }


  onUpdate(){
    if(this.postForm.valid){
      let obj : Iposts = {
        ...this.postForm.value,
        id : this.editId
      }
      console.log(obj);
      
      this._postService.updatePost(obj).subscribe(res => {
        this.isInEditMode = false
        this.postForm.reset()
        this._postService.setUpdatePost(obj)
      })
    }
  }

}
