# 🎓 Kampüs Otağı (UniForum) - Full-Stack Projesi

Kampüs Otağı, öğrencilerin üniversitelerle ilgili bilgi aldığı, deneyimlerini paylaştığı, mentorluk süreçlerine katıldığı ve kampüs etkinliklerini takip ettiği tam kapsamlı bir web platformudur.

Bu depo, projenin hem **Backend (Django)** hem de **Frontend (React)** kısımlarını içermektedir.

---

## 🛠️ Mimari ve Teknolojiler

### Backend (Arka Yüz) - `/backend` klasörü
* **Framework:** Django 6.0 & Django REST Framework (DRF)
* **Veri Tabanı:** SQLite
* **Yetkilendirme:** JWT (JSON Web Tokens)
* **Özellikler:** API endpointleri, Kullanıcı yönetimi (Öğrenci, Mentor, Elçi vb.), Otomatik Veri Yükleme (Seed) senaryoları.

### Frontend (Ön Yüz) - `/frontend` klasörü
* **Framework:** React 18 & TypeScript (Vite.js)
* **Stil:** Tailwind CSS & Glassmorphism UI
* **State Management:** Redux Toolkit
* **Özellikler:** Dinamik sayfa yönlendirmesi (React Router v6), Karanlık/Aydınlık (Dark/Light) tema desteği, JWT üzerinden Axios interceptor yönetimi.

---

## 🚀 Kurulum ve Çalıştırma Rehberi

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları sırasıyla uygulayın:

### 1. Backend'i Başlatmak
Terminalinizde yeni bir pencere açın ve sırasıyla şu komutları girin:

```bash
# 1. Backend klasörüne gidin
cd backend

# 2. Python sanal ortamını (venv) aktifleştirin
source venv/bin/activate
# (Windows kullanıyorsanız: venv\Scripts\activate)

# 3. Gerekli kütüphanelerin yüklü olduğundan emin olun (Gerekirse)
pip install -r requirements.txt

# 4. Veritabanı ve Seed verilerinin hazır olduğundan emin olun (Gerekirse)
python manage.py migrate
python manage.py seed_data

# 5. Django sunucusunu başlatın
python manage.py runserver
```
Backend `http://127.0.0.1:8000/` adresinde çalışmaya başlayacaktır. Django Admin paneline `http://127.0.0.1:8000/admin` adresinden **admin / admin123** bilgileriyle giriş yapabilirsiniz.

### 2. Frontend'i Başlatmak
Yeni bir terminal sekmesi açın ve sırasıyla şu komutları girin:

```bash
# 1. Frontend klasörüne gidin
cd frontend

# 2. Gerekli paketleri yükleyin
npm install

# 3. React (Vite) sunucusunu başlatın
npm run dev
```
Frontend `http://localhost:5173/` adresinde açılacaktır.

---

## 👤 Test Kullanıcıları
Arayüze hızlıca giriş yapabilmeniz için sistemde hazır 12 test kullanıcısı bulunmaktadır. Hepsinde şifre aynıdır.

**Şifre:** `pass1234`

| Kullanıcı Adı | Rolü | Üniversite |
| :--- | :--- | :--- |
| `ali_yilmaz` | Mentor | İTÜ |
| `selin_demir` | Elçi | ODTÜ |
| `mert_kaya` | Mezun | Boğaziçi Üniversitesi |
| `zeynep_celik` | Öğrenci | Hacettepe Üniversitesi |
| `admin` | Sistem Yöneticisi | (Admin Paneli İçin Şifre: `admin123`) |

---

## 👨‍💻 Geliştiriciler
Bu proje aşağıdaki geliştiriciler tarafından hazırlanmıştır:
* **Yusuf Gökali**
* **İbrahim ARSLAN**
