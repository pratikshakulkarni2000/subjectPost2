import { Component, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { Iposts } from '../../models/posts';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postArr : Array<Iposts> = [] 

  constructor(
    private _postService : PostService
  ) { }

   trackById(index : number,d : Iposts){
    return d.id
  }

  ngOnInit(): void {
    this.fetchData()
    this.getPosts()
    this.getRemove()
    this.getUpdate()
  }

  fetchData(){
    this._postService.fetAllData()
      .subscribe(res => {
        console.log(res);
        this.postArr = res
      })
  }


  getPosts(){
    this._postService.newPostObs$.subscribe({
      next : data => {
        this.postArr.unshift(data)
      }
    })
  }

  getRemove(){
    this._postService.removePostObs$.subscribe({
      next : data => {
        console.log(data);
        let getIndex = this.postArr.findIndex(r => r.id === data)
        this.postArr.splice(getIndex,1)
      }
    })
  }

  getUpdate(){
    this._postService.updatePostObs$.subscribe(res => {
      let getIndex = this.postArr.findIndex(u => u.id === res.id)
      this.postArr[getIndex] = res
    })
  }

}
