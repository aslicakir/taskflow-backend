# Postman Test Senaryoları

## Hazırlık

1. Proje klasöründe `npm install` çalıştır.
2. `npm start` ile sunucuyu aç.
3. `postman/TaskFlow.postman_collection.json` koleksiyonunu Postman'a aktar.
4. Koleksiyonun `baseUrl` değişkenini `http://localhost:3000` olarak bırak.

## Temel CRUD akışı

| Sıra | İstek | Beklenen durum |
|---|---|---|
| 1 | GET `/api/health` | 200 |
| 2 | GET `/api/tasks` | 200; `data` dizi, `meta` sayfa bilgileri |
| 3 | POST `/api/tasks` | 201; yanıtta yeni görev ve `id` |
| 4 | GET `/api/tasks/{id}` | 200; oluşturulan görev |
| 5 | PUT `/api/tasks/{id}` | 200; güncellenmiş alanlar |
| 6 | DELETE `/api/tasks/{id}` | 200; silindi mesajı |

POST yanıtındaki `id` değerini koleksiyonun `taskId` değişkenine yazıp GET detay, PUT ve DELETE isteklerinde kullan. Silme isteğinden sonra aynı ID ile detay isteği 404 dönmelidir.

## İsteğe bağlı uçlar

- Filtre: `GET /api/tasks?status=pending&priority=medium`; 200 ve eşleşen kayıtlar. Sıralama alias'ı: `GET /api/tasks?sort=createdAt&sortOrder=asc`; 200.
- Sayfalama/sıralama: `GET /api/tasks?page=1&limit=1&sortBy=title&sortOrder=asc`; 200, en fazla bir kayıt ve doğru `meta`.
- Arama: `GET /api/tasks/search?keyword=API`; 200 ve eşleşen görevler.
- Çalışana göre: `GET /api/tasks/assignee/Proje%20Ekibi`; 200 ve eşleşen görevler.
- Raporlar: completed, pending ve summary yollarının her biri 200 döndürmelidir.

## Doğrulama senaryoları

- POST isteğinde title, description, assignee veya priority alanlarından biri eksikse: 400.
- Boş veya boşluklardan oluşan title: 400.
- Bilinmeyen durum veya öncelik: 400.
- Bilinmeyen gövde alanı: 400.
- Limit 100'den büyük veya sayfa numarası geçersiz: 400.
- Keyword olmadan arama yolu: 400.
- Olmayan görev ID'siyle GET, PUT ve DELETE: 404.

Bu dosya manuel Postman kontrol adımlarını açıklar; otomatik test paketi değildir.
