# Kampüs Otağı - Backend

Django REST Framework tabanlı backend.

## Hızlı Başlangıç

```bash
# Virtual environment aktifleştir
source venv/bin/activate

# Migrasyonları uygula (zaten uygulandı)
python manage.py migrate

# Seed verilerini yükle (zaten yüklendi)
python manage.py seed_data

# Sunucuyu başlat
python manage.py runserver
```

## API Endpointleri

| Method | URL | Açıklama | Auth |
|--------|-----|----------|------|
| POST | `/api/auth/register/` | Kayıt | ✗ |
| POST | `/api/auth/login/` | Giriş (JWT) | ✗ |
| POST | `/api/auth/token/refresh/` | Token yenile | ✗ |
| POST | `/api/auth/logout/` | Çıkış | ✓ |
| GET/PATCH | `/api/auth/me/` | Profil | ✓ |
| GET | `/api/universities/` | Üniversiteler | ✗ |
| GET | `/api/forum/categories/` | Kategoriler | ✗ |
| GET/POST | `/api/forum/posts/` | Gönderiler | GET✗/POST✓ |
| GET | `/api/events/` | Etkinlikler | ✗ |

## Admin Paneli

http://localhost:8000/admin → **admin / admin123**

## Test Kullanıcıları

Tüm kullanıcıların şifresi: **pass1234**

- `ali_yilmaz` — Mentor (İTÜ)
- `selin_demir` — Elçi (ODTÜ)
- `emre_karahan` — Mezun (Sabancı)

## Uygulama Yapısı

```
accounts/  → Kullanıcı & JWT auth
api/       → Üniversite & Deneyim
forum/     → Forum, Kategori, Yorum
events/    → Kampüs Etkinlikleri
config/    → Proje ayarları
```
