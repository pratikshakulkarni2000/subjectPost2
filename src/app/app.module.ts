import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card'
import { MatIconModule } from '@angular/material/icon'
import { MatSnackBarModule } from '@angular/material/snack-bar'
import { MatDialogModule } from '@angular/material/dialog'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http'
import { ReactiveFormsModule } from '@angular/forms';
import { GetConfirmComponent } from './shared/postSubjectCrud/get-confirm/get-confirm.component';
import { PostDashboardComponent } from './shared/postSubjectCrud/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/postSubjectCrud/post-dashboard/post-form/post-form.component';
import { PostCardComponent } from './shared/postSubjectCrud/post-dashboard/post-card/post-card.component';
import { AuthInterceptor } from './shared/service/auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    GetConfirmComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [{
    provide : HTTP_INTERCEPTORS,
    useClass : AuthInterceptor,
    multi : true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
