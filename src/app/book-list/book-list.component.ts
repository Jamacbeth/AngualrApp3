import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService, Book } from '../book.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2>Book List</h2>
    <a routerLink="/add" class="btn">Add New Book</a>

    <ul>
      <li *ngFor="let book of books">
        <strong>{{ book.title }}</strong> by {{ book.author }}
        <p>{{ book.description }}</p>
        <p>Published: {{ book.published_year }}</p>
        
        <!-- Delete Button -->
        <button (click)="deleteBook(book.id)" class="delete-btn">
          Delete
        </button>
      </li>
    </ul>
  `,
  styles: [`
    .delete-btn {
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 5px 10px;
      border-radius: 4px;
      cursor: pointer;
      margin-left: 10px;
    }
    .delete-btn:hover {
      background-color: #c82333;
    }
  `]
})
export class BookListComponent implements OnInit {
  books: Book[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe(data => this.books = data);
  }

  deleteBook(id: number | undefined) {
    if (!id) return;

    if (confirm('Are you sure you want to delete this book?')) {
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