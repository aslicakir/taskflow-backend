# TaskFlow Kullanım Kılavuzu

## Sunucuyu başlatma

Node.js 18 veya üzeri kurulu olmalıdır. Proje klasöründe:

~~~bash
npm install
npm start
~~~

Sunucu `http://localhost:3000` adresinde başlar. Terminal penceresini açık bırak.

## Postman koleksiyonunu açma

1. Postman'da Import düğmesine bas.
2. Depodaki `postman/TaskFlow.postman_collection.json` dosyasını seç.
3. Koleksiyondaki `baseUrl` değişkeninin `http://localhost:3000` olduğunu doğrula.
4. İlk olarak Health ve Görevleri listele isteklerini gönder.

## Görev oluşturma ve yönetme

1. Görev ekle isteğinin Body bölümünde JSON gövdesini düzenle ve Send'e bas.
2. Yanıttaki görev `id` değerini koleksiyon değişkenlerindeki `taskId` alanına kopyala.
3. Bu değerle Görev detayı, Görev güncelle ve Görev sil isteklerini çalıştır.
4. Liste isteğinde query parametreleriyle filtre, arama, sayfa ve sıralama seçeneklerini değiştir.

## Raporları görüntüleme

Completed, Pending ve Summary istekleri sırasıyla tamamlanan görev sayısını, bekleyen görev sayısını ve genel durum özetini döndürür.

## Verilerin saklanması

Görevler `data/tasks.json` içinde saklanır. Bu dosyayı silmek mevcut görevleri kaldırır. Eğitim verilerini geri almak için depodaki başlangıç dosyasını kullan.
