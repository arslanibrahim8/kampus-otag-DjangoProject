from django.db import models


class Event(models.Model):
    CATEGORY_CHOICES = [
        ('conference', 'Konferans & Zirve'),
        ('concert', 'Konser & Etkinlik'),
        ('hackathon', 'Hackathon'),
        ('career', 'Kariyer Günü'),
        ('workshop', 'Atölye'),
        ('sports', 'Spor'),
        ('other', 'Diğer'),
    ]

    title = models.CharField(max_length=300)
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='other')
    university = models.CharField(max_length=255, blank=True)
    venue = models.CharField(max_length=255, blank=True)
    cover_image = models.URLField(max_length=500, blank=True, null=True)

    start_date = models.DateTimeField()
    end_date = models.DateTimeField(blank=True, null=True)

    organizer = models.CharField(max_length=255, blank=True)
    capacity = models.PositiveIntegerField(blank=True, null=True)
    attendees_count = models.PositiveIntegerField(default=0)
    registration_url = models.URLField(blank=True, null=True)

    tags = models.JSONField(default=list, blank=True)
    is_featured = models.BooleanField(default=False)
    is_free = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Etkinlik'
        verbose_name_plural = 'Etkinlikler'
        ordering = ['start_date']

    def __str__(self):
        return self.title
