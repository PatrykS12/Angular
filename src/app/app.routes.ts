import { Routes } from '@angular/router';
import { List } from './components/list/list';
import { Details } from './components/details/details';
import { AddPerson } from './components/add-person/add-person';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: List },
  { path: 'add', component: AddPerson }, 
  { path: 'details/:id', component: Details },
  { path: '**', component: NotFound }
];