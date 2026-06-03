from django.db import models
from django.contrib.auth.models import User


class Category(models.Model):
    CATEGORY_CHOICES = [
        ('academic', 'Akademik'),
        ('clubs', 'Kulüpler'),
        ('mentorship', 'Mentorluk'),
        ('projects', 'Projeler'),
        ('general', 'Genel'),
    ]

    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    type = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='general')
    icon = models.CharField(max_length=50, blank=True)
    description = models.TextField(blank=True)
    color = models.CharField(max_length=20, default='teal', blank=True)

    class Meta:
        verbose_name = 'Kategori'
        verbose_name_plural = 'Kategoriler'

    def __str__(self):
        return self.name


class Post(models.Model):
    CONTENT_TYPE_CHOICES = [
        ('discussion', 'Tartışma'),
        ('note', 'Not'),
        ('exam', 'Sınav Arşivi'),
        ('project', 'Proje'),
        ('announcement', 'Duyuru'),
    ]

    MATERIAL_TYPE_CHOICES = [
        ('pdf', 'PDF'),
        ('video', 'Video'),
        ('link', 'Link'),
        ('code', 'Kod'),
        ('text', 'Metin'),
    ]

    title = models.CharField(max_length=500)
    content = models.TextField()
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posts')
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='posts')

    content_type = models.CharField(max_length=20, choices=CONTENT_TYPE_CHOICES, default='discussion')
    material_type = models.CharField(max_length=20, choices=MATERIAL_TYPE_CHOICES, default='text', blank=True)

    # Academic filters
    university = models.CharField(max_length=255, blank=True)
    department = models.CharField(max_length=255, blank=True)
    course = models.CharField(max_length=255, blank=True)
    year_level = models.PositiveSmallIntegerField(blank=True, null=True)

    # Attachments / links
    attachment_url = models.URLField(blank=True, null=True)
    tags = models.JSONField(default=list, blank=True)

    # Stats
    views = models.PositiveIntegerField(default=0)
    upvotes = models.PositiveIntegerField(default=0)
    downloads = models.PositiveIntegerField(default=0)
    is_pinned = models.BooleanField(default=False)
    is_verified = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Gönderi'
        verbose_name_plural = 'Gönderiler'
        ordering = ['-is_pinned', '-created_at']

    def __str__(self):
        return self.title


class Comment(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments')
    content = models.TextField()
    upvotes = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Yorum'
        verbose_name_plural = 'Yorumlar'
        ordering = ['created_at']

    def __str__(self):
        return f"{self.author.username} → {self.post.title[:40]}"
