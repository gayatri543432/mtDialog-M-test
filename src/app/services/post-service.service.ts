// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { map, Observable } from 'rxjs';
// import { environment } from 'src/environments/environment';
// import { Ipost } from '../model/post';

// @Injectable({
//   providedIn: 'root'
// })
// export class PostServiceService {
//   private Base_url=environment.BASE_URL;
//   private post_url=`${this.Base_url}/posts.json`
//   constructor( private _http :HttpClient) { }

//   fetchPost():Observable<Ipost[]>{
//     return this._http.get<any>(this.post_url)
//       .pipe(
//         map((obj)=>{
//           let postArr=[]
//           for (const key in obj) {
//             postArr.push({
//               ...obj[key],
//               id:key
//             })
//           }
//           return postArr
//         })
//       )
//   }

//   createPost(post:Ipost):Observable<any>{
//     return this._http.post<any>(this.post_url,post)
//   }

//   updatePost(Post:Ipost):Observable<Ipost>{
//     let update_url=`${this.Base_url}/posts/${Post.id}.json`
//     return this._http.patch<Ipost>(update_url,Post)
//   }

//   removePost(id:string):Observable<string>{
//     let remove_url=`${this.Base_url}/posts/${id}.json`
//     return this._http.delete<any>(remove_url)
//   }
// }

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Ipost } from '../model/post';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostServiceService {

  private Base_url = environment.BASE_URL;
  private post_url = `${this.Base_url}/api/blogs`;

  constructor(private _http: HttpClient) { }

  fetchPost(): Observable<Ipost[]> {
    return this._http.get<any>(this.post_url)
      .pipe(
         map(res => res.data.map((post: any) => ({
          ...post,
          id: post._id
        })))
      )
      
  }

  createPost(post: Ipost): Observable<any> {
    return this._http.post<any>(this.post_url, post);
  }

  updatePost(Post: Ipost): Observable<Ipost> {
    let update_url = `${this.Base_url}/api/blogs/${Post.id}`;
    return this._http.patch<Ipost>(update_url, Post);
  }

  removePost(id: string): Observable<string> {
    let remove_url = `${this.Base_url}/api/blogs/${id}`;
    return this._http.delete<any>(remove_url);
  }

}
