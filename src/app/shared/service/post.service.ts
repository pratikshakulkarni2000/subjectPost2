import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { IpostRes, Iposts } from '../models/posts';
import { map, Observable, Subject } from 'rxjs';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  BASE_URL : string = environment.BASE_URL
  POST_URL : string = `${this.BASE_URL}/posts.json`

  constructor(
    private _httpClient : HttpClient,
    private _snackbBar : SnackbarService
  ) { }


  private newPostSub$ : Subject<Iposts> = new Subject<Iposts>()
  newPostObs$ : Observable<Iposts> = this.newPostSub$.asObservable()
  setnewPost(post : Iposts){
    this.newPostSub$.next(post)
  }


  private removePostSub$ : Subject<string> = new Subject<string>()
  removePostObs$ : Observable<string> = this.removePostSub$.asObservable()
  setRemovePost(post : string){
    this.removePostSub$.next(post)
  }

  private editPostSub$ : Subject<Iposts> = new Subject<Iposts>()
  editPostObs$ : Observable<Iposts> = this.editPostSub$.asObservable()
  setEditPost(post : Iposts){
    this.editPostSub$.next(post)
  }

  private updatePostSub$ : Subject<Iposts> = new Subject<Iposts>()
  updatePostObs$ : Observable<Iposts> = this.updatePostSub$.asObservable()
  setUpdatePost(post : Iposts){
    this.updatePostSub$.next(post)
  }




  fetAllData():Observable<Iposts[]>{
    return this._httpClient.get<any>(this.POST_URL).pipe(
      map(obj => {
        let postArr : Array<Iposts> = [] 
        for(const key in obj){
          postArr.unshift({...obj[key],id:key})
        }
        return postArr
      })
    )
  }


  createCard(card: Iposts) : Observable<IpostRes>{
    this._snackbBar.opensnackbar(`This post is added successfully!!!`)
    return this._httpClient.post<any>(this.POST_URL,card)
  }


  removePost(id : string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/posts/${id}.json`
    console.log(REMOVE_URL);
    this._snackbBar.opensnackbar(`This post is removed successfully!!!`)
    return this._httpClient.delete(REMOVE_URL)
  }

  updatePost(update : Iposts) : Observable<Iposts>{
    let UPDATE_URL = `${this.BASE_URL}/posts/${update.id}.json`
    this._snackbBar.opensnackbar(`This post is updated successfully!!!`)
    return this._httpClient.patch<Iposts>(UPDATE_URL,update)
  }

}
