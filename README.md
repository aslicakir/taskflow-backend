# TaskFlow Backend API

TaskFlow, görev ekleme ve görevleri takip etme işlemleri için hazırlanmış bir Node.js ve Express REST API eğitim projesidir. Görevler JSON dosyasında saklanır.

## Gereksinimler

- Node.js 18 veya üzeri
- npm

## Kurulum ve çalıştırma

1. Bu depoyu bilgisayarına indir veya klonla.
2. Proje klasöründe terminal aç.
3. Bağımlılıkları yükle:

   ```bash
   npm install
   ```

4. Sunucuyu başlat:

   ```bash
   npm start
   ```

API varsayılan olarak `http://localhost:3000` adresinde çalışır. `PORT` ortam değişkeni verilirse o port kullanılır.

## Uç noktalar

| Metot | Adres | Açıklama |
|---|---|---|
| GET | `/api/health` | API durumunu gösterir |
| GET | `/api/tasks` | Tüm görevleri listeler |
| GET | `/api/tasks/:id` | ID ile görev ayrıntısı getirir |
| POST | `/api/tasks` | Yeni görev oluşturur |
| PUT | `/api/tasks/:id` | Görevi günceller |
| DELETE | `/api/tasks/:id` | Görevi siler |

### Görev ekleme örneği

`POST http://localhost:3000/api/tasks` isteğini `Content-Type: application/json` başlığıyla gönder:

```json
{
  "title": "API dokümantasyonunu hazırla",
  "description": "Temel uç noktaları açıkla.",
  "assignee": "Proje Ekibi",
  "status": "pending",
  "priority": "medium"
}
```

Yeni görev oluşturulduğunda yanıt `201 Created` olur ve oluşturulan görevin `id` değeri döner. Bu ID'yi tek görev, güncelleme ve silme isteklerinde kullan.

### Güncelleme örneği

`PUT http://localhost:3000/api/tasks/{id}` adresine yalnızca değiştirmek istediğin alanları JSON olarak gönder:

```json
{
  "status": "completed",
  "priority": "low"
}
```

## Postman ile deneme

`postman/TaskFlow.postman_collection.json` dosyasını Postman'a içe aktar. Koleksiyonda `baseUrl` varsayılan olarak `http://localhost:3000`, `taskId` ise `task-001` değerindedir. Yeni görev oluşturduktan sonra dönen ID'yi koleksiyonun `taskId` değişkenine yaz. Her temel CRUD isteğini ayrı çalıştırıp başarılı yanıtların ekran görüntülerini `docs/` klasörüne ekle.

## Proje yapısı

```text
src/
  app.js
  server.js
  controllers/
  middleware/
  repositories/
  routes/
data/
  tasks.json
docs/
  delete-task.png
  get-task-detail.png
  get-task-list.png
  post-task-create.png
  proje-tanitimi.md
  put-task-update.png
postman/
  TaskFlow.postman_collection.json
```

## Veri saklama notu

Görev verileri `data/tasks.json` dosyasına kaydedilir. Bu nedenle sunucuyu durdurup yeniden başlatmak verileri silmez. Proje klasöründeki bu dosyayı silersen örnek görevler yeniden oluşturulmaz; başlangıç verilerini geri almak için depodaki `data/tasks.json` dosyasını tekrar kullan.
