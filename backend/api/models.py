from django.db import models

class Tag(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class Badge(models.Model):
    name = models.CharField(max_length=50, unique=True)
    icon = models.CharField(max_length=50, blank=True, null=True)

    def __str__(self):
        return self.name

class University(models.Model):
    UNIVERSITY_TYPES = [
        ('public', 'Public'),
        ('private', 'Private'),
    ]

    name = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    type = models.CharField(max_length=20, choices=UNIVERSITY_TYPES)
    cover_image = models.URLField(max_length=500, blank=True, null=True)
    
    # Rankings
    ranking_tr = models.IntegerField(blank=True, null=True)
    ranking_global = models.IntegerField(blank=True, null=True)
    
    # Stats
    stats_students = models.IntegerField(blank=True, null=True)
    stats_employability = models.IntegerField(blank=True, null=True)
    stats_intl_rate = models.IntegerField(blank=True, null=True)
    
    tags = models.ManyToManyField(Tag, blank=True)
    
    # JSON Fields for lists of strings
    departments = models.JSONField(default=list, blank=True)
    dorms = models.JSONField(default=list, blank=True)
    clubs = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.name

class Experience(models.Model):
    title = models.CharField(max_length=255)
    content = models.TextField()
    author = models.CharField(max_length=100)
    
    university = models.ForeignKey(University, on_delete=models.CASCADE, related_name='experiences')
    tags = models.ManyToManyField(Tag, blank=True)
    badge = models.ForeignKey(Badge, on_delete=models.SET_NULL, null=True, blank=True)
    
    upvotes = models.IntegerField(default=0)
    downvotes = models.IntegerField(default=0)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.author}"
