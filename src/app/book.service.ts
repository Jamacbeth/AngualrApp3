import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Book {
  id?: number;
  title: string;
  author: string;
  description?: string;
  published_year?: number;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {
private apiUrl = 'http://localhost:8080/book-api/api.php';
  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  addBook(book: Book): Observable<any> {
    return this.http.post(this.apiUrl, book);
  }

  deleteBook(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}?id=${id}`);
  }
  // src/app/book.service.ts
updateBook(id: number, book: Book): Observable<any> {
  return this.http.put(`${this.apiUrl}?id=${id}`, book);
}
}
