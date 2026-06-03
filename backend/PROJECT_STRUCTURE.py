"""
Kampüs Otağı — Django Backend
================================
Proje ve uygulama yapısı:

  kampus-otagi-backend/
  ├── config/              ← Proje ayarları (settings, urls, wsgi, asgi)
  │   ├── __init__.py
  │   ├── settings.py      ← Tüm ayarlar (DB, JWT, CORS, Apps)
  │   ├── urls.py          ← Ana URL yönlendirici
  │   ├── wsgi.py
  │   └── asgi.py
  │
  ├── accounts/            ← Kullanıcı yönetimi & JWT kimlik doğrulama
  │   ├── management/commands/
  │   │   └── seed_data.py ← 12 kullanıcı + tüm seed verisi
  │   ├── migrations/
  │   ├── admin.py
  │   ├── models.py        ← Profile (OneToOne → User)
  │   ├── serializers.py   ← Register / User / Profile serializers
  │   ├── views.py         ← RegisterView, MeView, LogoutView
  │   └── urls.py          ← /api/auth/* endpointleri
  │
  ├── api/                 ← Üniversite & Deneyim (mevcut)
  │   ├── migrations/
  │   ├── admin.py
  │   ├── models.py        ← University, Tag, Badge, Experience
  │   ├── serializers.py
  │   ├── views.py
  │   └── urls.py          ← /api/universities/, /api/experiences/
  │
  ├── forum/               ← Forum gönderileri & yorumlar
  │   ├── migrations/
  │   ├── admin.py
  │   ├── models.py        ← Category, Post, Comment
  │   ├── serializers.py
  │   ├── views.py         ← PostViewSet (upvote, comments actions)
  │   └── urls.py          ← /api/forum/*
  │
  ├── events/              ← Kampüs etkinlikleri
  │   ├── migrations/
  │   ├── admin.py
  │   ├── models.py        ← Event
  │   ├── serializers.py
  │   ├── views.py         ← EventViewSet
  │   └── urls.py          ← /api/events/
  │
  ├── db.sqlite3           ← SQLite veritabanı (geliştirme)
  ├── manage.py
  └── venv/                ← Python virtual environment

API ENDPOINTS
--------------
POST   /api/auth/register/          → Kayıt (access + refresh token döner)
POST   /api/auth/login/             → Giriş (JWT token al)
POST   /api/auth/token/refresh/     → Token yenile
POST   /api/auth/logout/            → Çıkış (token blacklist)
GET    /api/auth/me/                → Oturum açmış kullanıcı bilgisi
PATCH  /api/auth/me/                → Profil güncelle

GET    /api/universities/           → Üniversite listesi
GET    /api/universities/<id>/      → Üniversite detay

GET    /api/experiences/            → Deneyim listesi

GET    /api/forum/categories/       → Forum kategorileri
GET    /api/forum/posts/            → Gönderiler (filtre: category, content_type, university, search)
POST   /api/forum/posts/            → Yeni gönderi (auth gerekli)
GET    /api/forum/posts/<id>/       → Gönderi detay
POST   /api/forum/posts/<id>/upvote/    → Beğen
GET    /api/forum/posts/<id>/comments/  → Yorumlar
POST   /api/forum/posts/<id>/comments/  → Yorum ekle

GET    /api/events/                 → Etkinlik listesi (filtre: category, featured)
GET    /api/events/<id>/            → Etkinlik detay

ADMIN
------
http://localhost:8000/admin
Kullanıcı: admin | Şifre: admin123

TEST KULLANICILARI (tümü pass1234)
------------------------------------
ali_yilmaz    → Mentor   (İTÜ / Bilgisayar Müh.)
selin_demir   → Elçi     (ODTÜ / Yazılım Müh.)
mert_kaya     → Mezun    (Boğaziçi / Endüstri Müh.)
zeynep_celik  → Öğrenci  (Hacettepe / Tıp)
burak_sahin   → Öğrenci  (İTÜ / Elektrik-Elektronik)
fatma_arslan  → Mentor   (Ankara / Hukuk)
can_ozturk    → Öğrenci  (ODTÜ / Fizik)
elif_yldiz    → Öğrenci  (Koç / Ekonomi)
emre_karahan  → Mezun    (Sabancı / YBS)
nisa_bolat    → Öğrenci  (İst.Üni. / Mimarlık)
yusuf_ozkan   → Mentor   (Bilkent / Matematik)
"""
