# TaskFlow - Proje Tanıtımı

## Projenin amacı

TaskFlow, bir yazılım ekibinin görevlerini REST API üzerinden kaydetmesine ve takip etmesine yardımcı olan eğitim amaçlı bir görev yönetim sistemidir. Proje, Node.js ve Express.js ile backend geliştirme, routing, middleware, CRUD, JSON veri saklama ve API istemcisiyle çalışma konularını uygulamalı olarak gösterir.

## Senaryo

Bir ekip görev başlığını, açıklamasını, sorumlusunu, durumunu ve önceliğini takip etmek ister. API görev oluşturma, listeleme, ayrıntı görüntüleme, güncelleme ve silme işlemlerini sağlar. Liste uç noktası ayrıca durum, öncelik ve çalışan adına göre filtreleme; anahtar kelime araması, sıralama ve sayfalama sunar.

## Veri modeli

Bir görev; `id`, `title`, `description`, `assignee`, `status`, `priority`, `createdAt` ve `updatedAt` alanlarından oluşur. Durum değerleri `pending`, `in-progress` ve `completed`; öncelik değerleri `low`, `medium` ve `high` olarak doğrulanır.

## Kullanılan teknolojiler ve bileşenler

- Node.js ve Express.js
- Yerel JSON dosyasında veri saklama
- Görev gövdesi ve liste sorguları için doğrulama middleware'i
- İstek zamanı, HTTP metodu ve adresini yazan logger middleware'i
- Postman ile API istekleri

## API özeti

Görev uçları `/api/tasks` altında bulunur. `/api/reports` uçları tamamlanan ve bekleyen görev sayılarını, ayrıca genel durum ve öncelik özetini döndürür. `/api/health` sunucunun durumunu gösterir.

## Kapsam ve sınırlar

Bu proje eğitim ve yerel geliştirme amacıyla hazırlanmıştır. Veriler `data/tasks.json` dosyasına kaydedilir. Kimlik doğrulama, yetkilendirme ve ilişkisel veritabanı bu sürümün kapsamında değildir.
