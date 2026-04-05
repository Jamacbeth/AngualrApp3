import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService, Book } from '../book.service';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2>Book List</h2>
    
    <a routerLink="/add" class="add-btn">+ Add New Book</a>

    <div class="book-list">
      <div *ngFor="let book of books" class="book-card">
        <h3>{{ book.title }}</h3>
        <p class="author">by {{ book.author }}</p>
        <p class="description">{{ book.description }}</p>
        <p class="published">Published: {{ book.published_year }}</p>
        
        <div class="actions">
          <button (click)="editBook(book.id)" class="edit-btn">Edit</button>
          <button (click)="deleteBook(book.id)" class="delete-btn">Delete</button>
        </div>
      </div>
    </div>

    <p *ngIf="books.length === 0" class="no-books">No books found. Add some!</p>
  `,
  styles: [`
    .add-btn {
      display: inline-block;
      background: #007bff;
      color: white;
      padding: 12px 20px;
      text-decoration: none;
      border-radius: 6px;
      margin: 15px 0;
      font-weight: 500;
    }
    .book-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-top: 10px;
    }
    .book-card {
      border: 1px solid #ddd;
      padding: 18px;
      border-radius: 8px;
      background: #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .author { color: #555; margin: 4px 0; }
    .description { margin: 8px 0; line-height: 1.5; }
    .published { color: #666; font-size: 0.95em; }

    .actions {
      margin-top: 12px;
    }
    .edit-btn, .delete-btn {
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.95em;
      margin-right: 8px;
    }
    .edit-btn {
      background-color: #ffc107;
      color: black;
    }
    .edit-btn:hover {
      background-color: #e0a800;
    }
    .delete-btn {
      background-color: #dc3545;
      color: white;
    }
    .delete-btn:hover {
      background-color: #c82333;
    }
    .no-books {
      color: #888;
      font-style: italic;
    }
  `]
})
export class BookListComponent implements OnInit {
  books: Book[] = [];

  constructor(
    private bookService: BookService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe(data => this.books = data);
  }

  editBook(id: number | undefined) {
    if (id) {
      this.router.navigate(['/edit', id]);
    }
  }

  deleteBook(id: number | undefined) {
    if (!id) return;

    if (confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          alert('Book deleted successfully!');
          this.loadBooks();        // Refresh the list
        },
        error: (err) => {
          console.error(err);
          alert('Error deleting book');
        }
      });
    }
  }
}