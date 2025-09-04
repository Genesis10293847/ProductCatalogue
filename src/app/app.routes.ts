import { Routes } from '@angular/router';
import { Detail } from './detail/detail';
import { Product } from './product/product';
import { Home } from './home/home';

export const routes: Routes = [
    {path: "", component: Home},
    {path: "products", component: Product},
    {path: "details/:id", component: Detail}
];
