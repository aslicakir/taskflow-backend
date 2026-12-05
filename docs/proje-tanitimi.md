# TaskFlow - Proje Tanıtımı

## Projenin amacı

TaskFlow, yazılım ekiplerinin görevlerini tek bir REST API üzerinden kaydetmesine ve takip etmesine yardımcı olan eğitim amaçlı bir görev yönetim sistemi projesidir. Proje; Node.js ve Express.js ile sunucu geliştirme, REST uç noktaları tasarlama, JSON verisiyle çalışma, CRUD işlemleri ve middleware kullanımını uygulamalı olarak göstermek için hazırlanmıştır.

## Senaryo

Bir yazılım ekibi; görev başlığını ve açıklamasını, görevin atandığı kişiyi, durumunu ve önceliğini takip etmek istemektedir. TaskFlow API, istemcilerin görevleri eklemesine, listelemesine, ayrıntısını görmesine, güncellemesine ve silmesine imkân verir. Bu temel sürümde veriler proje içindeki `data/tasks.json` dosyasında saklanır.

## Kullanılan teknolojiler

- Node.js
- Express.js
- JSON dosyası ile basit yerel veri saklama
- Postman ile API isteklerini deneme

## Veri modeli

Her görev şu alanları içerir: `id`, `title`, `description`, `assignee`, `status`, `priority`, `createdAt` ve `updatedAt`. Görevler için örnek durum değerleri `pending`, `in-progress` ve `completed`; öncelik değerleri `low`, `medium` ve `high` olarak kullanılabilir.

## API özeti

Görev uç noktaları `/api/tasks` adresi altındadır. API; görev ekleme, tüm görevleri listeleme, tek bir görevin ayrıntısını alma, mevcut görevi güncelleme ve görevi silme işlemlerini destekler. Ayrıca `/api/health` uç noktası sunucunun çalışıp çalışmadığını gösterir. Logger middleware'i her isteğin zaman damgasını, HTTP metodunu ve adresini konsola yazar.

## Kapsam ve sınırlar

Bu proje eğitim amacıyla hazırlanmıştır. Veriler yerel JSON dosyasında tutulur; kullanıcı girişi, rol yönetimi ve ilişkisel veritabanı bu temel sürümün kapsamında değildir. Uygulama yerel bilgisayarda çalıştırılıp Postman üzerinden denenebilir.
