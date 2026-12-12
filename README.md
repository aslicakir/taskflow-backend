# TaskFlow Backend API

TaskFlow, ekiplerin görev ekleyip takip etmesi için hazırlanmış bir Node.js ve Express REST API eğitim projesidir. Görevler yerel JSON dosyasında saklanır.

## Gereksinimler

- Node.js 18 veya üzeri
- npm

## Kurulum ve çalıştırma

1. Depoyu indir veya klonla.
2. Proje klasöründe terminal aç.
3. Bağımlılıkları yükle:

~~~bash
npm install
~~~

4. Sunucuyu başlat:

~~~bash
npm start
~~~

API varsayılan olarak `http://localhost:3000` adresinde çalışır. Farklı bir port için `PORT` ortam değişkeni tanımlanabilir.

## API uçları

| Metot | Adres | Açıklama |
|---|---|---|
| GET | `/api/health` | API durumunu gösterir |
| GET | `/api/tasks` | Görevleri filtreler, arar, sıralar ve sayfalar |
| GET | `/api/tasks/search?keyword=API` | Görev başlığı ve açıklamasında arama yapar |
| GET | `/api/tasks/assignee/Proje%20Ekibi` | Çalışana atanan görevleri listeler |
| GET | `/api/tasks/:id` | Görev ayrıntısını getirir |
| POST | `/api/tasks` | Yeni görev oluşturur |
| PUT | `/api/tasks/:id` | Görevi kısmi olarak günceller |
| DELETE | `/api/tasks/:id` | Görevi siler |
| GET | `/api/reports/completed` | Tamamlanan görev sayısını verir |
| GET | `/api/reports/pending` | Bekleyen görev sayısını verir |
| GET | `/api/reports/summary` | Durum ve öncelik sayılarını özetler |

### Filtreleme, arama ve sayfalama

Görev listesi sorgu parametrelerini birleştirerek kullanabilir:

~~~text
GET /api/tasks?status=pending&priority=high&assignee=ekip&keyword=API&page=1&limit=5&sortBy=createdAt&sortOrder=desc
~~~

- `status`: `pending`, `in-progress` veya `completed`
- `priority`: `low`, `medium` veya `high`
- `assignee`: çalışan adında eşleşme
- `keyword`: görev başlığı veya açıklamasında arama
- `page`: 1'den başlayan sayfa numarası
- `limit`: sayfa başına 1-100 görev (varsayılan 10)
- `sortBy` veya yönergedeki kısa adla `sort`: `createdAt`, `updatedAt`, `title`, `status`, `priority` veya `assignee`
- `sortOrder`: `asc` ya da `desc`

Liste yanıtı `data` ve `meta` alanlarını içerir. `meta`; sayfa, limit, toplam kayıt ve toplam sayfa sayılarını döndürür.

### Görev oluşturma

`POST /api/tasks` isteğini JSON gövdesiyle gönder:

~~~json
{
  "title": "API dokümantasyonunu hazırla",
  "description": "Temel uç noktaları açıkla.",
  "assignee": "Proje Ekibi",
  "status": "pending",
  "priority": "medium"
}
~~~

Yeni görev yanıtı `201 Created` olur. `title`, `description`, `assignee` ve `priority` zorunludur. `status` isteğe bağlıdır ve gönderilmezse `pending` kullanılır. Görev güncellemesinde yalnızca değişecek alanları gönderebilirsin. Geçersiz alanlar için API `400 Bad Request` döndürür.

### Postman

`postman/TaskFlow.postman_collection.json` dosyasını Postman'a içe aktar. Koleksiyon `baseUrl` değişkenini `http://localhost:3000` olarak kullanır. Görev oluşturduktan sonra yanıttaki `id` değerini `taskId` değişkenine yaz.

## Belgeler

- [API başvurusu](docs/api-reference.md)
- [Postman test senaryoları](docs/manual-test-scenarios.md)
- [Kullanım kılavuzu](docs/user-guide.md)
- [Proje tanıtımı](docs/proje-tanitimi.md)

## Proje yapısı

~~~text
src/
  app.js
  server.js
  controllers/
  middleware/
  repositories/
  routes/
  services/
data/
  tasks.json
docs/
  api-reference.md
  delete-task.png
  get-task-detail.png
  get-task-list.png
  manual-test-scenarios.md
  post-task-create.png
  proje-tanitimi.md
  put-task-update.png
  user-guide.md
postman/
  TaskFlow.postman_collection.json
~~~

## Veri saklama

Görevler `data/tasks.json` dosyasına yazılır ve sunucu yeniden başlatıldığında korunur. Bu eğitim projesi yerel geliştirme için tasarlanmıştır; ilişkisel veritabanı, kimlik doğrulama ve yetkilendirme kapsam dışındadır.
