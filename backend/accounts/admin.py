from django.contrib import admin
from .models import Profile


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'role', 'university', 'department', 'is_verified']
    list_filter = ['role', 'is_verified']
    search_fields = ['user__username', 'university', 'department']
    list_editable = ['is_verified']
