import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  categories: Category[] = [
    { id: 1, name: 'Smartphones' },
    { id: 2, name: 'Laptops' },
    { id: 3, name: 'Headphones' },
    { id: 4, name: 'Tablets' }
  ];

  products: Product[] = [
    // ===================== SMARTPHONES (categoryId: 1) =====================
    {
      id: 1,
      name: 'Apple iPhone 15 128GB (черный)',
      description: 'Dynamic Island, A16 Bionic',
      price: 449990,
      image: 'https://placehold.co/400x300?text=iPhone+15',
      link: 'https://kaspi.kz/shop/p/apple-iphone-15-128gb-chernyi-113137790/',
      rating: 4.9,
      likes: 0,
      categoryId: 1
    },
    {
      id: 2,
      name: 'Samsung Galaxy S23 5G 8/256 (зеленый)',
      description: 'Dynamic AMOLED 2X, Snapdragon',
      price: 399990,
      image: 'https://placehold.co/400x300?text=Galaxy+S23',
      link: 'https://kaspi.kz/shop/p/samsung-galaxy-s23-5g-8-gb-256-gb-zelenyi-108915923/',
      rating: 4.8,
      likes: 0,
      categoryId: 1
    },
    {
      id: 3,
      name: 'Samsung Galaxy A55 5G 8/256 (темно-синий)',
      description: 'Super AMOLED 120Hz, 5000mAh',
      price: 219990,
      image: 'https://placehold.co/400x300?text=Galaxy+A55',
      link: 'https://kaspi.kz/shop/p/samsung-galaxy-a55-5g-8-gb-256-gb-temno-sinii-117420207/',
      rating: 4.8,
      likes: 0,
      categoryId: 1
    },
    {
      id: 4,
      name: 'Xiaomi Redmi Note 13 4G 8/256 (синий)',
      description: 'AMOLED 120Hz, 108MP',
      price: 119990,
      image: 'https://placehold.co/400x300?text=Redmi+Note+13',
      link: 'https://kaspi.kz/shop/p/xiaomi-redmi-note-13-4g-8-gb-256-gb-sinii-116797422/',
      rating: 4.7,
      likes: 0,
      categoryId: 1
    },
    {
      id: 5,
      name: 'Google Pixel 8 8/128 (черный)',
      description: 'OLED 120Hz, Tensor',
      price: 329990,
      image: 'https://placehold.co/400x300?text=Pixel+8',
      link: 'https://kaspi.kz/shop/p/google-pixel-8-8-gb-128-gb-chernyi-113692654/',
      rating: 4.7,
      likes: 0,
      categoryId: 1
    },

    // ===================== LAPTOPS (categoryId: 2) =====================
    {
      id: 6,
      name: 'Apple MacBook Air 13 2020 M1 8/256 (MGN63)',
      description: 'Apple M1, 13.3", macOS',
      price: 399990,
      image: 'https://placehold.co/400x300?text=MacBook+Air+M1',
      link: 'https://kaspi.kz/shop/p/apple-macbook-air-13-2020-13-3-8-gb-ssd-256-gb-macos-mgn63-100797845/',
      rating: 4.9,
      likes: 0,
      categoryId: 2
    },
    {
      id: 7,
      name: 'Apple MacBook Air 13 2022 8/256 (MLXY3)',
      description: '13.6", macOS, Air 2022',
      price: 499990,
      image: 'https://placehold.co/400x300?text=MacBook+Air+2022',
      link: 'https://kaspi.kz/shop/p/apple-macbook-air-13-2022-13-6-8-gb-ssd-256-gb-macos-mlxy3-106110064/',
      rating: 4.8,
      likes: 0,
      categoryId: 2
    },
    {
      id: 8,
      name: 'Apple MacBook Air 15 2023 8/256 (MQKP3RU/A)',
      description: '15.3", Liquid Retina, macOS',
      price: 649990,
      image: 'https://placehold.co/400x300?text=MacBook+Air+15+2023',
      link: 'https://kaspi.kz/shop/p/apple-macbook-air-15-2023-15-3-8-gb-ssd-256-gb-macos-mqkp3ru-a-111217765/',
      rating: 4.9,
      likes: 0,
      categoryId: 2
    },
    {
      id: 9,
      name: 'Acer Aspire 5 15.6" 16GB/512GB (A515-57G)',
      description: '15.6", SSD 512, для учебы/работы',
      price: 359990,
      image: 'https://placehold.co/400x300?text=Acer+Aspire+5',
      link: 'https://kaspi.kz/shop/p/acer-aspire-5-15-6-16-gb-ssd-512-gb-bez-os-a515-57g-nx-knzer-001-113816470/',
      rating: 4.7,
      likes: 0,
      categoryId: 2
    },
    {
      id: 10,
      name: 'HP Pavilion 15.6" 16GB/512GB Win11 (15-eg2020ci)',
      description: 'Intel Core i5, IPS, Win 11',
      price: 399990,
      image: 'https://placehold.co/400x300?text=HP+Pavilion+15',
      link: 'https://kaspi.kz/shop/p/hp-pavilion-15-6-16-gb-ssd-512-gb-win-11-15-eg2020ci-6g811ea-108001774/',
      rating: 4.7,
      likes: 0,
      categoryId: 2
    },

    // ===================== HEADPHONES (categoryId: 3) =====================
    {
      id: 11,
      name: 'Apple AirPods Pro 2 (белый)',
      description: 'ANC, пространственное аудио',
      price: 119990,
      image: 'https://placehold.co/400x300?text=AirPods+Pro+2',
      link: 'https://kaspi.kz/shop/p/naushniki-apple-airpods-pro-2nd-generation-with-wireless-magsafe-charging-case-belyi-113677582/',
      rating: 4.9,
      likes: 0,
      categoryId: 3
    },
    {
      id: 12,
      name: 'Sony WH-1000XM5 (черный)',
      description: 'Топовое шумоподавление, BT',
      price: 199990,
      image: 'https://placehold.co/400x300?text=Sony+WH-1000XM5',
      link: 'https://kaspi.kz/shop/p/naushniki-sony-wh-1000xm5-chernyi-105259822/',
      rating: 4.8,
      likes: 0,
      categoryId: 3
    },
    {
      id: 13,
      name: 'JBL Tune 510BT (черный)',
      description: 'Pure Bass, до 40 часов',
      price: 19990,
      image: 'https://placehold.co/400x300?text=JBL+Tune+510BT',
      link: 'https://kaspi.kz/shop/p/naushniki-jbl-tune-510bt-chernyi-101420081/',
      rating: 4.7,
      likes: 0,
      categoryId: 3
    },
    {
      id: 14,
      name: 'Samsung Galaxy Buds2 Pro (белый)',
      description: 'Hi-Fi 24-bit, ANC',
      price: 79990,
      image: 'https://placehold.co/400x300?text=Galaxy+Buds2+Pro',
      link: 'https://kaspi.kz/shop/p/naushniki-samsung-galaxy-buds2-pro-belyi-106128764/',
      rating: 4.8,
      likes: 0,
      categoryId: 3
    },
    {
      id: 15,
      name: 'Marshall Major IV (черный)',
      description: 'Накладные, беспроводные',
      price: 69990,
      image: 'https://placehold.co/400x300?text=Marshall+Major+IV',
      link: 'https://kaspi.kz/shop/p/naushniki-marshall-major-iv-chernyi-102138144/',
      rating: 4.7,
      likes: 0,
      categoryId: 3
    },

    // ===================== TABLETS (categoryId: 4) =====================
    {
      id: 16,
      name: 'Apple iPad 10.9 2022 Wi-Fi 4/64 (серебристый)',
      description: 'A14 Bionic, 10.9", Wi-Fi',
      price: 239990,
      image: 'https://placehold.co/400x300?text=iPad+10.9+2022',
      link: 'https://kaspi.kz/shop/p/apple-ipad-10-9-2022-wi-fi-10-9-djuim-4-gb-64-gb-serebristyi-107264764/',
      rating: 4.8,
      likes: 0,
      categoryId: 4
    },
    {
      id: 17,
      name: 'Samsung Galaxy Tab S9 11" 8/128 (графит)',
      description: 'AMOLED 11", мощный планшет',
      price: 399990,
      image: 'https://placehold.co/400x300?text=Galaxy+Tab+S9',
      link: 'https://kaspi.kz/shop/p/samsung-galaxy-tab-s9-sm-x716bzaas-11-djuim-8-gb-128-gb-grafit-112488621/',
      rating: 4.8,
      likes: 0,
      categoryId: 4
    },
    {
      id: 18,
      name: 'Xiaomi Pad 6 11" 8/256 (голубой)',
      description: 'Snapdragon, 11", быстрый',
      price: 189990,
      image: 'https://placehold.co/400x300?text=Xiaomi+Pad+6',
      link: 'https://kaspi.kz/shop/p/xiaomi-pad-6-11-djuim-8-gb-256-gb-goluboi-112468565/',
      rating: 4.8,
      likes: 0,
      categoryId: 4
    },
    {
      id: 19,
      name: 'Huawei MatePad 11 Wi-Fi 10.9" 6/128 (серый)',
      description: '10.9", Snapdragon 865',
      price: 169990,
      image: 'https://placehold.co/400x300?text=Huawei+MatePad+11',
      link: 'https://kaspi.kz/shop/p/huawei-matepad-11-wi-fi-10-9-djuim-6-gb-128-gb-seryi-102420544/',
      rating: 4.7,
      likes: 0,
      categoryId: 4
    },
    {
      id: 20,
      name: 'Lenovo Tab P11 2nd Gen 11.5" 6/128 (серый)',
      description: '11.5", экран и звук',
      price: 159990,
      image: 'https://placehold.co/400x300?text=Lenovo+Tab+P11',
      link: 'https://kaspi.kz/shop/p/lenovo-tab-p11-2nd-gen-zabg0021ru-11-5-djuim-6-gb-128-gb-seryi-113952980/',
      rating: 4.7,
      likes: 0,
      categoryId: 4
    }
  ];

  getCategories(): Category[] {
    return this.categories;
  }

  getProductsByCategory(categoryId: number): Product[] {
    return this.products.filter(p => p.categoryId === categoryId);
  }
}
