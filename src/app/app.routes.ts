import { AbsoluteSourceSpan } from '@angular/compiler';
import { Home } from './home/home';
import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Portfolio } from './portfolio/portfolio';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'portfolio', component: Portfolio },
];
