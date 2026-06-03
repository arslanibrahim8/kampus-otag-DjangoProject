from django.contrib import admin
from .models import Tag, Badge, University, Experience

@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ['name']

@admin.register(Badge)
class BadgeAdmin(admin.ModelAdmin):
    list_display = ['name', 'icon']

@admin.register(University)
class UniversityAdmin(admin.ModelAdmin):
    list_display = ['name', 'city', 'type', 'ranking_tr', 'stats_students']
    list_filter = ['type', 'city']
    search_fields = ['name']

@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'university', 'badge', 'upvotes', 'created_at']
    list_filter = ['university', 'badge']
    search_fields = ['title', 'content', 'author']
