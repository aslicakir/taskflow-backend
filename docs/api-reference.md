# TaskFlow API Başvurusu

## Başlangıç

Sunucuyu `npm start` ile başlat. Temel adres `http://localhost:3000` olur. JSON gövdeli POST ve PUT isteklerinde `Content-Type: application/json` kullan.

## Görev uçları

| Metot | Yol | Başarı yanıtı | Açıklama |
|---|---|---|---|
| GET | `/api/health` | 200 | Sunucu durumu |
| GET | `/api/tasks` | 200 | Filtrelenmiş ve sayfalanmış görev listesi |
| GET | `/api/tasks/search?keyword=API` | 200 | Başlık ve açıklamada arama |
| GET | `/api/tasks/assignee/Proje%20Ekibi` | 200 | Çalışan adına göre görevler |
| GET | `/api/tasks/:id` | 200 | Tek görev |
| POST | `/api/tasks` | 201 | Yeni görev |
| PUT | `/api/tasks/:id` | 200 | Görev alanlarını güncelle |
| DELETE | `/api/tasks/:id` | 200 | Görevi sil |

### Liste sorguları

`GET /api/tasks?status=pending&priority=high&assignee=ekip&keyword=API&page=1&limit=5&sortBy=createdAt&sortOrder=desc`

Parametreler isteğe bağlıdır. Varsayılan sayfa 1, varsayılan limit 10'dur. Limit 1-100 arasında olmalıdır. Durum seçenekleri `pending`, `in-progress`, `completed`; öncelik seçenekleri `low`, `medium`, `high` değerleridir. Sıralama alanları `createdAt`, `updatedAt`, `title`, `status`, `priority` ve `assignee`; `sortBy` veya kısa `sort` parametresiyle gönderilebilir. Sıralama yönü `asc` veya `desc` olabilir.

Başarılı liste yanıtı:

~~~json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 0,
    "totalPages": 0
  }
}
~~~

Arama yolunda `keyword` zorunludur. Arama, başlık ve açıklama alanlarında büyük/küçük harf duyarsız yapılır. Çalışan yolu çalışanın adının bir bölümüne göre eşleşme bulur.

### Görev oluşturma

İstek gövdesi:

~~~json
{
  "title": "API dokümantasyonunu hazırla",
  "description": "Temel uç noktaları açıkla.",
  "assignee": "Proje Ekibi",
  "status": "pending",
  "priority": "medium"
}
~~~

`title`, `description`, `assignee` ve `priority` zorunludur. `description` en fazla 1000, `title` 120, `assignee` 100 karakter olabilir. Durum ve öncelik yalnızca yukarıdaki tanımlı değerleri kabul eder. `status` gönderilmezse `pending` kullanılır.

Başarılı yanıt `201 Created` ve oluşturulan görev nesnesini döndürür.

### Görev güncelleme

`PUT /api/tasks/{id}` gövdesinde değişecek bir veya daha fazla alan gönder. Alan doğrulamaları görev eklemeyle aynıdır. Boş gövde, bilinmeyen alan veya geçersiz değer `400 Bad Request` döndürür.

### Raporlar

| Metot | Yol | Yanıt verisi |
|---|---|---|
| GET | `/api/reports/completed` | `{ "data": { "count": 0 } }` |
| GET | `/api/reports/pending` | `{ "data": { "count": 0 } }` |
| GET | `/api/reports/summary` | Toplam görev, durum/öncelik dağılımları ve tamamlanma yüzdesi |

### Hata yanıtları

- `400`: geçersiz JSON, doğrulama veya sorgu parametresi hatası
- `404`: bulunmayan görev veya uç nokta
- `500`: beklenmeyen sunucu hatası

Hata örneği:

~~~json
{
  "message": "status şu değerlerden biri olmalıdır: pending, in-progress, completed."
}
~~~
