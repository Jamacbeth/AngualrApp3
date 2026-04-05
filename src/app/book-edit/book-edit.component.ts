import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BookService, Book } from '../book.service';

@Component({
  selector: 'app-book-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Edit Book</h2>
    <form [formGroup]="bookForm" (ngSubmit)="onSubmit()">
      <input formControlName="title" placeholder="Title" required>
      <input formControlName="author" placeholder="Author" required>
      <textarea formControlName="description" placeholder="Description"></textarea>
      <input type="number" formControlName="published_year" placeholder="Published Year">

      <button type="submit" [disabled]="bookForm.invalid">Update Book</button>
      <button type="button" (click)="cancel()">Cancel</button>
    </form>
  `
})
export class BookEditComponent implements OnInit {
  bookForm: FormGroup;
  bookId!: number;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      description: [''],
      published_year: ['']
    });
  }

  ngOnInit() {
    this.bookId = Number(this.route.snapshot.paramMap.get('id'));
    
    this.bookService.getBooks().subscribe(books => {
      const book = books.find(b => b.id === this.bookId);
      if (book) {
        this.bookForm.patchValue(book);
      }
    });
  }

  onSubmit() {
    if (this.bookForm.valid) {
      this.bookService.updateBook(this.bookId, this.bookForm.value).subscribe({
        next: () => {
          alert('Book updated successfully!');
          this.router.navigate(['/list']);
        },
        error: (err) => alert('Error updating book')
      });
    }
  }

  cancel() {
    this.router.navigate(['/list']);
  }
}