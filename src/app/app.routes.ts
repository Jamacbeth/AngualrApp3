import { Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list.component';
import { BookAddComponent } from './book-add/book-add.component';
import { BookEditComponent } from './book-edit/book-edit.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Protected Routes (only for logged-in users)
  { path: 'list', component: BookListComponent, canActivate: [AuthGuard] },
  { path: 'add', component: BookAddComponent, canActivate: [AuthGuard] },
  { path: 'edit/:id', component: BookEditComponent, canActivate: [AuthGuard] },

  { path: '**', redirectTo: '/login' }
];