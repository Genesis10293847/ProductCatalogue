import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-detail',
  imports: [ CommonModule, RouterModule ],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail implements OnInit {
    productId: number | null = null;
  product: any = null;

  products = [
  {id: 1, name: "iPhone 12", price: 28000, location: "SM Baguio", availability: "In Stock", display: "6.1-inch OLED", processor: "A14 Bionic", storage: "128GB", rearCamera: "12MP Dual", frontCamera: "12MP", os: "iOS 16", battery: "2815mAh"},
  {id: 2, name: "Samsung Galaxy S21", price: 25000, location: "SM Rosales", availability: "Low Stock", display: "6.2-inch AMOLED", processor: "Exynos 2100", storage: "128GB", rearCamera: "64MP Triple", frontCamera: "10MP", os: "Android 13", battery: "4000mAh"},
  {id: 3, name: "Xiaomi Redmi Note 11", price: 11000, location: "Ayala Cebu", availability: "Out of Stock", display: "6.43-inch AMOLED", processor: "Snapdragon 680", storage: "128GB", rearCamera: "50MP Quad", frontCamera: "13MP", os: "Android 12", battery: "5000mAh"},
  {id: 4, name: "Oppo Reno 8", price: 18000, location: "SM Manila", availability: "In Stock", display: "6.4-inch AMOLED", processor: "Dimensity 1300", storage: "256GB", rearCamera: "50MP Triple", frontCamera: "32MP", os: "Android 13", battery: "4500mAh"},
  {id: 5, name: "Realme GT Neo", price: 16000, location: "Glorietta Makati", availability: "In Stock", display: "6.6-inch AMOLED", processor: "Dimensity 1200", storage: "128GB", rearCamera: "64MP Triple", frontCamera: "16MP", os: "Android 12", battery: "4500mAh"},
  {id: 6, name: "Huawei P40", price: 20000, location: "SM North EDSA", availability: "Limited", display: "6.1-inch OLED", processor: "Kirin 990 5G", storage: "128GB", rearCamera: "50MP Triple", frontCamera: "32MP", os: "HarmonyOS", battery: "3800mAh"},
  {id: 7, name: "iPhone 13 Pro", price: 42000, location: "Greenbelt Makati", availability: "In Stock", display: "6.1-inch OLED 120Hz", processor: "A15 Bionic", storage: "256GB", rearCamera: "12MP Triple", frontCamera: "12MP", os: "iOS 17", battery: "3095mAh"},
  {id: 8, name: "Samsung Galaxy A52", price: 15000, location: "SM Clark", availability: "Low Stock", display: "6.5-inch AMOLED", processor: "Snapdragon 720G", storage: "128GB", rearCamera: "64MP Quad", frontCamera: "32MP", os: "Android 13", battery: "4500mAh"},
  {id: 9, name: "Xiaomi Poco X3", price: 12000, location: "Robinsons Manila", availability: "In Stock", display: "6.67-inch LCD 120Hz", processor: "Snapdragon 732G", storage: "128GB", rearCamera: "64MP Quad", frontCamera: "20MP", os: "Android 12", battery: "5160mAh"},
  {id: 10, name: "Oppo A94", price: 13000, location: "SM Seaside Cebu", availability: "In Stock", display: "6.43-inch AMOLED", processor: "Helio P95", storage: "128GB", rearCamera: "48MP Quad", frontCamera: "32MP", os: "Android 11", battery: "4310mAh"},
  {id: 11, name: "Realme 8 Pro", price: 14000, location: "SM Fairview", availability: "Out of Stock", display: "6.4-inch AMOLED", processor: "Snapdragon 720G", storage: "128GB", rearCamera: "108MP Quad", frontCamera: "16MP", os: "Android 12", battery: "4500mAh"},
  {id: 12, name: "Huawei Nova 9", price: 17000, location: "Ayala Trinoma", availability: "In Stock", display: "6.57-inch OLED 120Hz", processor: "Snapdragon 778G", storage: "128GB", rearCamera: "50MP Quad", frontCamera: "32MP", os: "HarmonyOS", battery: "4300mAh"},
  {id: 13, name: "iPhone SE 2020", price: 22000, location: "SM Dasmariñas", availability: "Limited", display: "4.7-inch Retina LCD", processor: "A13 Bionic", storage: "64GB", rearCamera: "12MP", frontCamera: "7MP", os: "iOS 16", battery: "1821mAh"},
  {id: 14, name: "Samsung Galaxy Note 20", price: 35000, location: "SM Baguio", availability: "Low Stock", display: "6.7-inch AMOLED", processor: "Exynos 990", storage: "256GB", rearCamera: "64MP Triple", frontCamera: "10MP", os: "Android 12", battery: "4300mAh"},
  {id: 15, name: "Xiaomi Mi 11 Lite", price: 19000, location: "SM Rosales", availability: "In Stock", display: "6.55-inch AMOLED", processor: "Snapdragon 732G", storage: "128GB", rearCamera: "64MP Triple", frontCamera: "16MP", os: "Android 13", battery: "4250mAh"},
  {id: 16, name: "Oppo Find X3", price: 28000, location: "SM Bacolod", availability: "In Stock", display: "6.7-inch AMOLED 120Hz", processor: "Snapdragon 870", storage: "256GB", rearCamera: "50MP Quad", frontCamera: "32MP", os: "Android 12", battery: "4500mAh"},
  {id: 17, name: "Realme Narzo 50", price: 10000, location: "SM Iloilo", availability: "In Stock", display: "6.6-inch LCD 120Hz", processor: "Helio G96", storage: "128GB", rearCamera: "50MP Triple", frontCamera: "16MP", os: "Android 12", battery: "5000mAh"},
  {id: 18, name: "Huawei Y9s", price: 9000, location: "SM Pampanga", availability: "Out of Stock", display: "6.59-inch LCD", processor: "Kirin 710F", storage: "128GB", rearCamera: "48MP Triple", frontCamera: "16MP", os: "Android 10", battery: "4000mAh"},
  {id: 19, name: "iPhone 11", price: 26000, location: "Robinsons Galleria", availability: "In Stock", display: "6.1-inch LCD", processor: "A13 Bionic", storage: "128GB", rearCamera: "12MP Dual", frontCamera: "12MP", os: "iOS 16", battery: "3110mAh"},
  {id: 20, name: "Samsung Galaxy Z Flip", price: 50000, location: "SM Aura", availability: "Low Stock", display: "6.7-inch Foldable AMOLED", processor: "Snapdragon 888", storage: "256GB", rearCamera: "12MP Dual", frontCamera: "10MP", os: "Android 13", battery: "3300mAh"},
  {id: 21, name: "Xiaomi Redmi 10C", price: 8000, location: "SM Davao", availability: "In Stock", display: "6.71-inch LCD", processor: "Snapdragon 680", storage: "64GB", rearCamera: "50MP Dual", frontCamera: "5MP", os: "Android 12", battery: "5000mAh"},
  {id: 22, name: "Oppo A16", price: 7000, location: "SM General Santos", availability: "In Stock", display: "6.52-inch LCD", processor: "Helio G35", storage: "64GB", rearCamera: "13MP Triple", frontCamera: "8MP", os: "Android 11", battery: "5000mAh"},
  {id: 23, name: "Realme C25", price: 7500, location: "SM Megamall", availability: "Limited", display: "6.5-inch LCD", processor: "Helio G70", storage: "64GB", rearCamera: "48MP Triple", frontCamera: "8MP", os: "Android 12", battery: "6000mAh"},
  {id: 24, name: "Huawei Mate 40 Pro", price: 43000, location: "SM Tarlac", availability: "Low Stock", display: "6.76-inch OLED 90Hz", processor: "Kirin 9000", storage: "256GB", rearCamera: "50MP Quad", frontCamera: "13MP", os: "HarmonyOS", battery: "4400mAh"},
  {id: 25, name: "iPhone XR", price: 21000, location: "SM Bacoor", availability: "Out of Stock", display: "6.1-inch LCD", processor: "A12 Bionic", storage: "64GB", rearCamera: "12MP", frontCamera: "7MP", os: "iOS 15", battery: "2942mAh"},
  {id: 26, name: "Samsung Galaxy M32", price: 12000, location: "SM Lucena", availability: "In Stock", display: "6.4-inch AMOLED 90Hz", processor: "Helio G80", storage: "128GB", rearCamera: "64MP Quad", frontCamera: "20MP", os: "Android 12", battery: "6000mAh"},
  {id: 27, name: "Xiaomi Poco F3", price: 17000, location: "Ayala Malls Manila Bay", availability: "In Stock", display: "6.67-inch AMOLED 120Hz", processor: "Snapdragon 870", storage: "256GB", rearCamera: "48MP Triple", frontCamera: "20MP", os: "Android 13", battery: "4520mAh"},
  {id: 28, name: "Oppo Reno 7", price: 19000, location: "SM Sta. Rosa", availability: "In Stock", display: "6.43-inch AMOLED", processor: "Snapdragon 778G", storage: "128GB", rearCamera: "64MP Triple", frontCamera: "32MP", os: "Android 13", battery: "4500mAh"},
  {id: 29, name: "Realme X7 Max", price: 20000, location: "SM Calamba", availability: "Low Stock", display: "6.43-inch AMOLED 120Hz", processor: "Dimensity 1200", storage: "256GB", rearCamera: "64MP Triple", frontCamera: "16MP", os: "Android 12", battery: "4500mAh"},
  {id: 30, name: "Huawei Y7a", price: 8500, location: "SM Legazpi", availability: "In Stock", display: "6.67-inch LCD", processor: "Kirin 710A", storage: "128GB", rearCamera: "48MP Quad", frontCamera: "8MP", os: "Android 10", battery: "5000mAh"}
];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId);
  }
}
