# Destek Talebi (Support Ticket) Yönetim Paneli

**Teknolojiler:** React (useState, useEffect) • react-hook-form • localStorage • Vite • Tailwind CSS

### Zorunlu
- [x] react-hook-form ile yeni talep formu (Başlık, Kategori, Sipariş No, Öncelik, Açıklama)
- [x] Tüm validasyon kuralları (başlık 5–80, açıklama min. 15, sipariş no min. 6)
- [x] Sipariş Numarası alanı sadece "Ödeme Sorunu" seçilince görünüyor, değişince gizleniyor
- [x] Hatalar `alert()` ile değil, her alanın altında gösteriliyor
- [x] Başarılı gönderimde talep listenin en üstüne ekleniyor, form `reset()` ile sıfırlanıyor
- [x] Kart üzerinde başlık, kategori, renk kodlu öncelik rozeti, tarih, durum ve sipariş no
- [x] Kart üzerinden durum değiştirme (Açık → İnceleniyor → Çözüldü) ve onay pencereli silme
- [x] Canlı özet kartları (Toplam, Açık, Acil) — derived state ile
- [x] Durum filtresi (Tümü / Açık / İnceleniyor / Çözüldü) + büyük/küçük harf duyarsız anlık arama, birlikte çalışıyor
- [x] localStorage senkronizasyonu (sayfa yenilenince veriler korunuyor)
- [x] İlk açılışta 800ms yükleme göstergesi (setTimeout)
- [x] İki farklı boş durum: hiç talep yok / arama sonucu yok
- [x] Bileşenlere bölünmüş mimari (8 bileşen)
- [x] Tailwind CSS ile responsive, modern tasarım

## Klasör Yapısı

```
src/
├── main.jsx               # Giriş noktası
├── App.jsx                # Ana bileşen, state ve fonksiyonlar
├── index.css              # Tailwind CSS ve özel animasyonlar
├── components/
│   ├── SummaryCards.jsx   # Üstteki 3 özet kart
│   ├── TicketForm.jsx     # Yeni talep formu (react-hook-form)
│   ├── FilterBar.jsx      # Arama + durum sekmeleri + sıralama
│   ├── TicketList.jsx     # Liste / yükleniyor / boş durum kararı
│   ├── TicketCard.jsx     # Tek bir talep kartı
│   ├── EmptyState.jsx     # Boş durum mesajı
│   └── ConfirmModal.jsx   # Silme onay penceresi
├── data/
│   └── sampleTickets.js   # Örnek veriler
└── utils/
    └── helpers.js         # Sabitler ve yardımcı fonksiyonlar
```

## Canlı Link

 https://ysnkayaa.github.io/support-request-management/
