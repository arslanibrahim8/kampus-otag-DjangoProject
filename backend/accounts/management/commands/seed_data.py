from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta
import random

from accounts.models import Profile
from forum.models import Category, Post, Comment
from events.models import Event
from api.models import University, Tag, Experience


USERS_DATA = [
    {"username": "admin", "email": "admin@kampusotagi.com", "first_name": "Admin", "last_name": "Kullanıcı", "password": "admin123", "role": "ambassador", "university": "İTÜ", "department": "Bilgisayar Mühendisliği", "is_staff": True, "is_verified": True},
    {"username": "ali_yilmaz", "email": "ali@example.com", "first_name": "Ali", "last_name": "Yılmaz", "password": "pass1234", "role": "mentor", "university": "İTÜ", "department": "Bilgisayar Mühendisliği", "is_verified": True},
    {"username": "selin_demir", "email": "selin@example.com", "first_name": "Selin", "last_name": "Demir", "password": "pass1234", "role": "ambassador", "university": "ODTÜ", "department": "Yazılım Mühendisliği", "is_verified": True},
    {"username": "mert_kaya", "email": "mert@example.com", "first_name": "Mert", "last_name": "Kaya", "password": "pass1234", "role": "alumni", "university": "Boğaziçi Üniversitesi", "department": "Endüstri Mühendisliği", "is_verified": True},
    {"username": "zeynep_celik", "email": "zeynep@example.com", "first_name": "Zeynep", "last_name": "Çelik", "password": "pass1234", "role": "student", "university": "Hacettepe Üniversitesi", "department": "Tıp", "is_verified": False},
    {"username": "burak_sahin", "email": "burak@example.com", "first_name": "Burak", "last_name": "Şahin", "password": "pass1234", "role": "student", "university": "İTÜ", "department": "Elektrik-Elektronik Mühendisliği", "is_verified": False},
    {"username": "fatma_arslan", "email": "fatma@example.com", "first_name": "Fatma", "last_name": "Arslan", "password": "pass1234", "role": "mentor", "university": "Ankara Üniversitesi", "department": "Hukuk", "is_verified": True},
    {"username": "can_ozturk", "email": "can@example.com", "first_name": "Can", "last_name": "Öztürk", "password": "pass1234", "role": "student", "university": "ODTÜ", "department": "Fizik", "is_verified": False},
    {"username": "elif_yldiz", "email": "elif@example.com", "first_name": "Elif", "last_name": "Yıldız", "password": "pass1234", "role": "student", "university": "Koç Üniversitesi", "department": "Ekonomi", "is_verified": False},
    {"username": "emre_karahan", "email": "emre@example.com", "first_name": "Emre", "last_name": "Karahan", "password": "pass1234", "role": "alumni", "university": "Sabancı Üniversitesi", "department": "Yönetim Bilişim Sistemleri", "is_verified": True},
    {"username": "nisa_bolat", "email": "nisa@example.com", "first_name": "Nisa", "last_name": "Bolat", "password": "pass1234", "role": "student", "university": "İstanbul Üniversitesi", "department": "Mimarlık", "is_verified": False},
    {"username": "yusuf_ozkan", "email": "yusuf@example.com", "first_name": "Yusuf", "last_name": "Özkan", "password": "pass1234", "role": "mentor", "university": "Bilkent Üniversitesi", "department": "Matematik", "is_verified": True},
]

AVATARS = [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Ali",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Selin",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Mert",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Zeynep",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Burak",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatma",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Can",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Elif",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Emre",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Nisa",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Yusuf",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
]

CATEGORIES_DATA = [
    {"name": "Akademik", "slug": "academic", "type": "academic", "icon": "📚", "description": "Ders notları, sınav arşivleri ve akademik tartışmalar", "color": "blue"},
    {"name": "Kulüpler", "slug": "clubs", "type": "clubs", "icon": "🎭", "description": "Öğrenci kulüpleri, etkinlikler ve duyurular", "color": "purple"},
    {"name": "Mentorluk", "slug": "mentorship", "type": "mentorship", "icon": "🎯", "description": "Kıdemli öğrencilerden kariyer ve akademik tavsiyeler", "color": "green"},
    {"name": "Projeler", "slug": "projects", "type": "projects", "icon": "🚀", "description": "Ortak projeler ve iş birliği fırsatları", "color": "orange"},
    {"name": "Genel", "slug": "general", "type": "general", "icon": "💬", "description": "Genel kampüs sohbeti", "color": "gray"},
]

POSTS_DATA = [
    {
        "title": "Algoritma Analizi ve Big O Notation — Kapsamlı PDF Notları",
        "content": "İTÜ Algoritma Analizi dersi için hazırladığım kapsamlı Big O Notation notlarını paylaşıyorum. Rekürsiyon ağaçları, Master Theorem ve amortized analysis konularını kapsıyor. Dönem sonu sınavında 95 aldım 🎉",
        "category_slug": "academic",
        "content_type": "note",
        "material_type": "pdf",
        "university": "İTÜ",
        "department": "Bilgisayar Mühendisliği",
        "course": "Algoritma Analizi",
        "year_level": 2,
        "tags": ["Algoritma", "Big O", "PDF", "İTÜ"],
        "attachment_url": "https://drive.google.com/example/algo-notes.pdf",
        "upvotes": 47,
        "views": 312,
        "is_verified": True,
        "author_username": "ali_yilmaz",
    },
    {
        "title": "React Native ile Kampüs Otağı Mobil Uygulaması — Backend Geliştirici Aranıyor",
        "content": "Kampüs uygulaması geliştiriyoruz! React Native frontend hazır, Django REST backend için deneyimli birine ihtiyacımız var. Haftalık 5-6 saat, uzaktan çalışma. Portfolyonuzu DM'den atın.",
        "category_slug": "projects",
        "content_type": "project",
        "material_type": "text",
        "university": "ODTÜ",
        "department": "Yazılım Mühendisliği",
        "tags": ["React Native", "Django", "Mobil", "Arıyorum"],
        "upvotes": 23,
        "views": 178,
        "author_username": "selin_demir",
    },
    {
        "title": "Roma Hukuku — 5 Yıllık Sınav Soruları Arşivi",
        "content": "Ankara Üniversitesi Hukuk Fakültesi Roma Hukuku dersi için 2019-2024 arası çıkmış soruları ve çözümlerini derledim. PDF formatında, sayfa başına 2 soru.",
        "category_slug": "academic",
        "content_type": "exam",
        "material_type": "pdf",
        "university": "Ankara Üniversitesi",
        "department": "Hukuk",
        "course": "Roma Hukuku",
        "year_level": 1,
        "tags": ["Hukuk", "Roma Hukuku", "Sınav", "Arşiv"],
        "upvotes": 31,
        "views": 220,
        "is_verified": True,
        "author_username": "fatma_arslan",
    },
    {
        "title": "Girişimcilik Zirvesi 2024 — ODTÜ Teknokent'te Buluşuyoruz!",
        "content": "Bu yıl üçüncü kez düzenlenen Girişimcilik Zirvesi için kayıtlar açıldı. 50+ konuşmacı, 20+ workshop. Erken kayıt fırsatını kaçırmayın!",
        "category_slug": "clubs",
        "content_type": "announcement",
        "material_type": "link",
        "university": "ODTÜ",
        "tags": ["Girişimcilik", "Zirve", "Etkinlik", "ODTÜ"],
        "upvotes": 56,
        "views": 445,
        "author_username": "selin_demir",
    },
    {
        "title": "Yazılım Mühendisliği Kariyerine Geçiş — Ekonomi'den Koda",
        "content": "Ekonomi bölümünden mezun olduktan sonra 1 yılda yazılım mühendisi oldum. Hangi kaynakları kullandım, hangi projeleri yaptım, ilk işimi nasıl buldum — hepsini anlattım.",
        "category_slug": "mentorship",
        "content_type": "discussion",
        "material_type": "text",
        "university": "Koç Üniversitesi",
        "department": "Ekonomi",
        "tags": ["Kariyer", "Yazılım", "Geçiş", "Mentorluk"],
        "upvotes": 89,
        "views": 623,
        "is_verified": True,
        "author_username": "emre_karahan",
    },
    {
        "title": "Veri Yapıları — Linked List ve Ağaç Yapıları Görsel Özet",
        "content": "İTÜ ve ODTÜ Veri Yapıları dersleri için hazırladığım görsel özet. Tüm temel operasyonların karmaşıklık analizi ile birlikte, animasyonlu açıklamalar YouTube'da.",
        "category_slug": "academic",
        "content_type": "note",
        "material_type": "video",
        "university": "İTÜ",
        "department": "Bilgisayar Mühendisliği",
        "course": "Veri Yapıları",
        "year_level": 1,
        "tags": ["Veri Yapıları", "Linked List", "Ağaç", "Video"],
        "attachment_url": "https://youtube.com/example/data-structures",
        "upvotes": 72,
        "views": 519,
        "author_username": "burak_sahin",
    },
    {
        "title": "Yapay Zeka Hackathon — 48 Saat, 10.000 TL Ödül!",
        "content": "Sabancı Üniversitesi ev sahipliğinde, 48 saatlik AI Hackathon başlıyor. Sağlık, eğitim ve enerji alanlarında çözüm üretecek takımlar arıyoruz. Kayıt linki profil sayfamda.",
        "category_slug": "projects",
        "content_type": "announcement",
        "material_type": "link",
        "university": "Sabancı Üniversitesi",
        "tags": ["Hackathon", "Yapay Zeka", "Ödül", "Sabancı"],
        "upvotes": 102,
        "views": 781,
        "is_pinned": True,
        "author_username": "emre_karahan",
    },
    {
        "title": "Diferansiyel Denklemler — ODTÜ Sınav Çözümleri 2023-2024",
        "content": "ODTÜ Fizik bölümü Diferansiyel Denklemler dersinin 2023-2024 dönem sonu sınav soruları ve detaylı çözümleri. Laplace dönüşümü ve Fourier serisi de dahil.",
        "category_slug": "academic",
        "content_type": "exam",
        "material_type": "pdf",
        "university": "ODTÜ",
        "department": "Fizik",
        "course": "Diferansiyel Denklemler",
        "year_level": 2,
        "tags": ["Matematik", "Diferansiyel", "Sınav", "ODTÜ"],
        "upvotes": 38,
        "views": 267,
        "author_username": "can_ozturk",
    },
    {
        "title": "Kampüste Bütçe Yönetimi — Öğrenciler İçin Pratik Rehber",
        "content": "Yurt, yemek, ulaşım ve kitap masraflarını nasıl yönetirsiniz? Gerçek rakamlar ve kategoriler ile pratik bütçe planı şablonu paylaşıyorum.",
        "category_slug": "mentorship",
        "content_type": "discussion",
        "material_type": "text",
        "tags": ["Bütçe", "Kampüs Hayatı", "Öğrenci", "Para"],
        "upvotes": 64,
        "views": 482,
        "is_verified": True,
        "author_username": "mert_kaya",
    },
    {
        "title": "Mimarlık Stüdyosu Projesi — Sürdürülebilir Kampüs Tasarımı",
        "content": "3. Sınıf stüdyo projemiz için sürdürülebilir kampüs tasarımı konseptleri geliştiriyorum. Fikir paylaşmak isteyen Mimarlık ve Çevre Mühendisliği öğrencileri DM atabilir.",
        "category_slug": "projects",
        "content_type": "project",
        "material_type": "text",
        "university": "İstanbul Üniversitesi",
        "department": "Mimarlık",
        "year_level": 3,
        "tags": ["Mimarlık", "Sürdürülebilir", "Tasarım", "Proje"],
        "upvotes": 19,
        "views": 143,
        "author_username": "nisa_bolat",
    },
]

EVENTS_DATA = [
    {
        "title": "Girişimcilik Zirvesi 2024",
        "description": "Türkiye'nin en büyük öğrenci girişimcilik zirvesi. 50+ konuşmacı, 20+ workshop, 500+ katılımcı. Startup ekosistemi, yatırımcılar ve başarılı girişimcilerle buluşun.",
        "category": "conference",
        "university": "ODTÜ",
        "venue": "ODTÜ Vişnelik Tesisleri, Ankara",
        "cover_image": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        "start_date": timezone.now() + timedelta(days=15),
        "end_date": timezone.now() + timedelta(days=16),
        "organizer": "ODTÜ Girişimcilik Kulübü",
        "capacity": 500,
        "attendees_count": 342,
        "tags": ["Girişimcilik", "Startup", "Yatırım"],
        "is_featured": True,
        "is_free": False,
    },
    {
        "title": "AI Hackathon İstanbul 2024",
        "description": "48 saatlik yoğun yapay zeka hackathonu. Sağlık, eğitim ve enerji alanlarında AI çözümleri geliştirin. 10.000 TL nakit ödül + mentorluk süreci.",
        "category": "hackathon",
        "university": "Sabancı Üniversitesi",
        "venue": "Sabancı Üniversitesi, Tuzla",
        "cover_image": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
        "start_date": timezone.now() + timedelta(days=8),
        "end_date": timezone.now() + timedelta(days=10),
        "organizer": "IEEE Sabancı",
        "capacity": 200,
        "attendees_count": 178,
        "tags": ["Hackathon", "AI", "Yazılım"],
        "is_featured": True,
        "is_free": True,
    },
    {
        "title": "Kampüs Kariyer Günleri 2024",
        "description": "İTÜ, ODTÜ, Boğaziçi ve Koç Üniversitesi'nden 60+ şirket katılıyor. CV hazırlama workshopları, bire bir röportaj simülasyonları ve networking fırsatları.",
        "category": "career",
        "university": "İTÜ",
        "venue": "İTÜ Ayazağa Kampüsü, Süleyman Demirel Kültür Merkezi",
        "cover_image": "https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=1200&q=80",
        "start_date": timezone.now() + timedelta(days=22),
        "end_date": timezone.now() + timedelta(days=23),
        "organizer": "İTÜ Kariyer Ofisi",
        "capacity": 1000,
        "attendees_count": 621,
        "tags": ["Kariyer", "İş", "Networking"],
        "is_featured": True,
        "is_free": True,
    },
    {
        "title": "Python & Django Atölyesi",
        "description": "Sıfırdan Django ile REST API geliştirme. 3 günlük yoğun atölye, her gün 6 saat. Laptop zorunlu. Başlangıç-orta seviye.",
        "category": "workshop",
        "university": "Bilkent Üniversitesi",
        "venue": "Bilkent Üniversitesi EA Binası",
        "cover_image": "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80",
        "start_date": timezone.now() + timedelta(days=5),
        "end_date": timezone.now() + timedelta(days=7),
        "organizer": "Bilkent ACM",
        "capacity": 30,
        "attendees_count": 28,
        "tags": ["Python", "Django", "Workshop", "Kod"],
        "is_free": False,
    },
    {
        "title": "Bahar Konseri — Kampüs Rock Festivali",
        "description": "Boğaziçi Kampüsü'nde bahar şenliğinin en ses getiren etkinliği! 5 farklı öğrenci grubu sahne alıyor. Giriş ücretsiz, yerler sınırlı.",
        "category": "concert",
        "university": "Boğaziçi Üniversitesi",
        "venue": "Boğaziçi Üniversitesi Güney Kampüs Açık Hava Sahnesi",
        "cover_image": "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80",
        "start_date": timezone.now() + timedelta(days=3),
        "organizer": "Boğaziçi Müzik Kulübü",
        "capacity": 800,
        "attendees_count": 412,
        "tags": ["Müzik", "Konser", "Bahar", "Festival"],
        "is_free": True,
    },
]


class Command(BaseCommand):
    help = 'Kampüs Otağı için 12 örnek kullanıcı, kategoriler, postlar ve etkinlikler oluşturur.'

    def handle(self, *args, **kwargs):
        self.stdout.write('🗑️  Eski veriler temizleniyor...')
        Comment.objects.all().delete()
        Post.objects.all().delete()
        Category.objects.all().delete()
        Event.objects.all().delete()
        Profile.objects.all().delete()
        User.objects.filter(is_superuser=False).delete()

        # ── Users ──────────────────────────────────────────────────────────────
        self.stdout.write('👥 Kullanıcılar oluşturuluyor...')
        created_users = {}
        for i, data in enumerate(USERS_DATA):
            is_staff = data.pop('is_staff', False)
            is_verified = data.pop('is_verified', False)
            role = data.pop('role')
            university = data.pop('university', '')
            department = data.pop('department', '')
            password = data.pop('password')

            user, created = User.objects.get_or_create(
                username=data['username'],
                defaults={**data, 'is_staff': is_staff}
            )
            if created:
                user.set_password(password)
                user.save()

            Profile.objects.update_or_create(
                user=user,
                defaults={
                    'role': role,
                    'university': university,
                    'department': department,
                    'is_verified': is_verified,
                    'avatar': AVATARS[i % len(AVATARS)],
                    'bio': f"{university} {department} öğrencisi. Kampüs Otağı topluluğu üyesi.",
                    'badges': [role] if is_verified else [],
                }
            )
            created_users[user.username] = user
            self.stdout.write(f'  ✓ {user.username}')

        # ── Categories ────────────────────────────────────────────────────────
        self.stdout.write('📂 Kategoriler oluşturuluyor...')
        created_cats = {}
        for cat_data in CATEGORIES_DATA:
            cat, _ = Category.objects.get_or_create(slug=cat_data['slug'], defaults=cat_data)
            created_cats[cat.slug] = cat
            self.stdout.write(f'  ✓ {cat.name}')

        # ── Posts ─────────────────────────────────────────────────────────────
        self.stdout.write('📝 Forum gönderileri oluşturuluyor...')
        created_posts = []
        for post_data in POSTS_DATA:
            cat_slug = post_data.pop('category_slug')
            author_username = post_data.pop('author_username')
            author = created_users.get(author_username)
            category = created_cats.get(cat_slug)
            post = Post.objects.create(author=author, category=category, **post_data)
            created_posts.append(post)
            self.stdout.write(f'  ✓ {post.title[:50]}...')

        # ── Comments ──────────────────────────────────────────────────────────
        self.stdout.write('💬 Yorumlar ekleniyor...')
        sample_comments = [
            "Çok faydalı içerik, teşekkürler! 🙏",
            "Bu tam aradığım şeydi, paylaşım için sağ ol.",
            "Benzer soruları ben de yaşadım, notların gerçekten çok kapsamlı.",
            "Harika bir girişim! Başarılar dilerim.",
            "Ben de katılmak istiyorum, nasıl başvurabilirim?",
        ]
        all_users = list(created_users.values())
        for post in created_posts[:5]:
            for j in range(random.randint(1, 3)):
                commenter = random.choice(all_users)
                Comment.objects.create(
                    post=post,
                    author=commenter,
                    content=random.choice(sample_comments),
                )

        # ── Events ────────────────────────────────────────────────────────────
        self.stdout.write('🎉 Etkinlikler oluşturuluyor...')
        for event_data in EVENTS_DATA:
            event = Event.objects.create(**event_data)
            self.stdout.write(f'  ✓ {event.title}')

        # ── Universities (api app) ─────────────────────────────────────────────
        self.stdout.write('🏛️  Üniversiteler oluşturuluyor...')
        uni_data_list = [
            {"name": "İstanbul Teknik Üniversitesi", "city": "İstanbul", "type": "public", "ranking_tr": 1, "ranking_global": 521, "stats_students": 42000, "stats_employability": 92, "stats_intl_rate": 8, "departments": ["Bilgisayar Mühendisliği", "Makine Mühendisliği", "Elektrik-Elektronik Mühendisliği"], "cover_image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80"},
            {"name": "Orta Doğu Teknik Üniversitesi", "city": "Ankara", "type": "public", "ranking_tr": 2, "ranking_global": 601, "stats_students": 30000, "stats_employability": 94, "stats_intl_rate": 12, "departments": ["Yazılım Mühendisliği", "Kimya Mühendisliği", "İnşaat Mühendisliği"], "cover_image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"},
            {"name": "Boğaziçi Üniversitesi", "city": "İstanbul", "type": "public", "ranking_tr": 3, "ranking_global": 651, "stats_students": 17000, "stats_employability": 96, "stats_intl_rate": 15, "departments": ["Bilgisayar Mühendisliği", "Endüstri Mühendisliği", "İşletme"], "cover_image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80"},
            {"name": "Hacettepe Üniversitesi", "city": "Ankara", "type": "public", "ranking_tr": 4, "ranking_global": 701, "stats_students": 50000, "stats_employability": 88, "stats_intl_rate": 5, "departments": ["Tıp", "Eczacılık", "Sağlık Bilimleri"], "cover_image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80"},
            {"name": "Koç Üniversitesi", "city": "İstanbul", "type": "private", "ranking_tr": 5, "ranking_global": 801, "stats_students": 8500, "stats_employability": 97, "stats_intl_rate": 22, "departments": ["İşletme", "Hukuk", "Uluslararası İlişkiler"], "cover_image": "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=1200&q=80"},
            {"name": "Sabancı Üniversitesi", "city": "İstanbul", "type": "private", "ranking_tr": 6, "ranking_global": 851, "stats_students": 7000, "stats_employability": 95, "stats_intl_rate": 18, "departments": ["Mühendislik", "Sosyal Bilimler", "Yönetim Bilimleri"], "cover_image": "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1200&q=80"},
        ]

        for uni_d in uni_data_list:
            uni, _ = University.objects.get_or_create(name=uni_d['name'], defaults=uni_d)
            # Add some tags
            for tag_name in ['Kampüs Hayatı', 'Teknoloji', 'Kariyer']:
                tag, _ = Tag.objects.get_or_create(name=tag_name)
                uni.tags.add(tag)
            self.stdout.write(f'  ✓ {uni.name}')

        self.stdout.write(self.style.SUCCESS('\n✅ Seed tamamlandı! 12 kullanıcı, 5 kategori, 10 post, 5 etkinlik, 6 üniversite oluşturuldu.'))
        self.stdout.write('📌 Admin paneli: http://localhost:8000/admin')
        self.stdout.write('📌 Admin giriş: admin / admin123')
        self.stdout.write('📌 Test kullanıcı: ali_yilmaz / pass1234')
