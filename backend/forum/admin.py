from django.contrib import admin
from .models import Category, Post, Comment


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'type']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'category', 'content_type', 'is_verified', 'is_pinned', 'upvotes', 'views', 'created_at']
    list_filter = ['category', 'content_type', 'material_type', 'is_verified', 'is_pinned']
    search_fields = ['title', 'content', 'author__username']
    list_editable = ['is_verified', 'is_pinned']



@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['author', 'post', 'created_at']
    search_fields = ['author__username', 'content']
