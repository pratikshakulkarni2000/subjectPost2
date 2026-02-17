import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Iposts } from 'src/app/shared/models/posts';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { PostService } from 'src/app/shared/service/post.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  @Input() data !: Iposts

  constructor(
    private _dialog : MatDialog,
    private _service : PostService
  ) { }

  ngOnInit(): void {
  }

  onRemove(){
    let matConfig  = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this post with id ${this.data.id}`
    matConfig.width = "500px"

    let matRef = this._dialog.open(GetConfirmComponent,matConfig)
   matRef.afterClosed().subscribe(res => {
    if(res){
      console.log(res);
      this._service.removePost(this.data.id).subscribe({
        next : data => {
          console.log(data);
          this._service.setRemovePost(this.data.id)
        },
        error : err => {
          console.log(err)
        }
      })
    }
   }) 
  }


  onEdit(){
    this._service.setEditPost(this.data)
  }

}
