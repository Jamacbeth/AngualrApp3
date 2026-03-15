import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../book.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Add New Book</h2>
    <form [formGroup]="bookForm" (ngSubmit)="onSubmit()">
      <input formControlName="title" placeholder="Title" required>
      <input formControlName="author" placeholder="Author" required>
      <textarea formControlName="description" placeholder="Description"></textarea>
      <input type="number" formControlName="published_year" placeholder="Published Year">
      <button type="submit" [disabled]="bookForm.invalid">Add Book</button>
    </form>
  `
})
export class BookAddComponent {
  bookForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private router: Router
  ) {
    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      description: [''],
      published_year: ['']
    });
  }

  onSubmit() {
    if (this.bookForm.valid) {
      this.bookService.addBook(this.bookForm.value).subscribe(() => {
        alert('Book added!');
        this.router.navigate(['/list']);
      });
    }
  }
}