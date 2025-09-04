import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [ RouterModule,CommonModule ],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  product = [
  {id: 1, name: "iPhone 12", price: 28000, location: "SM Baguio", availability: "In Stock"},
  {id: 2, name: "Samsung Galaxy S21", price: 25000, location: "SM Rosales", availability: "Low Stock"},
  {id: 3, name: "Xiaomi Redmi Note 11", price: 11000, location: "Ayala Cebu", availability: "Out of Stock"},
  {id: 4, name: "Oppo Reno 8", price: 18000, location: "SM Manila", availability: "In Stock"},
  {id: 5, name: "Realme GT Neo", price: 16000, location: "Glorietta Makati", availability: "In Stock"},
  {id: 6, name: "Huawei P40", price: 20000, location: "SM North EDSA", availability: "Limited"},
  {id: 7, name: "iPhone 13 Pro", price: 42000, location: "Greenbelt Makati", availability: "In Stock"},
  {id: 8, name: "Samsung Galaxy A52", price: 15000, location: "SM Clark", availability: "Low Stock"},
  {id: 9, name: "Xiaomi Poco X3", price: 12000, location: "Robinsons Manila", availability: "In Stock"},
  {id: 10, name: "Oppo A94", price: 13000, location: "SM Seaside Cebu", availability: "In Stock"},
  {id: 11, name: "Realme 8 Pro", price: 14000, location: "SM Fairview", availability: "Out of Stock"},
  {id: 12, name: "Huawei Nova 9", price: 17000, location: "Ayala Trinoma", availability: "In Stock"},
  {id: 13, name: "iPhone SE 2020", price: 22000, location: "SM Dasmariñas", availability: "Limited"},
  {id: 14, name: "Samsung Galaxy Note 20", price: 35000, location: "SM Baguio", availability: "Low Stock"},
  {id: 15, name: "Xiaomi Mi 11 Lite", price: 19000, location: "SM Rosales", availability: "In Stock"},
  {id: 16, name: "Oppo Find X3", price: 28000, location: "SM Bacolod", availability: "In Stock"},
  {id: 17, name: "Realme Narzo 50", price: 10000, location: "SM Iloilo", availability: "In Stock"},
  {id: 18, name: "Huawei Y9s", price: 9000, location: "SM Pampanga", availability: "Out of Stock"},
  {id: 19, name: "iPhone 11", price: 26000, location: "Robinsons Galleria", availability: "In Stock"},
  {id: 20, name: "Samsung Galaxy Z Flip", price: 50000, location: "SM Aura", availability: "Low Stock"},
  {id: 21, name: "Xiaomi Redmi 10C", price: 8000, location: "SM Davao", availability: "In Stock"},
  {id: 22, name: "Oppo A16", price: 7000, location: "SM General Santos", availability: "In Stock"},
  {id: 23, name: "Realme C25", price: 7500, location: "SM Megamall", availability: "Limited"},
  {id: 24, name: "Huawei Mate 40 Pro", price: 43000, location: "SM Tarlac", availability: "Low Stock"},
  {id: 25, name: "iPhone XR", price: 21000, location: "SM Bacoor", availability: "Out of Stock"},
  {id: 26, name: "Samsung Galaxy M32", price: 12000, location: "SM Lucena", availability: "In Stock"},
  {id: 27, name: "Xiaomi Poco F3", price: 17000, location: "Ayala Malls Manila Bay", availability: "In Stock"},
  {id: 28, name: "Oppo Reno 7", price: 19000, location: "SM Sta. Rosa", availability: "In Stock"},
  {id: 29, name: "Realme X7 Max", price: 20000, location: "SM Calamba", availability: "Low Stock"},
  {id: 30, name: "Huawei Y7a", price: 8500, location: "SM Legazpi", availability: "In Stock"}
];

}
