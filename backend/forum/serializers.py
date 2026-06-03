from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Category, Post, Comment


class AuthorSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()
    avatar = serializers.SerializerMethodField()
    is_verified = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'role', 'avatar', 'is_verified']

    def get_role(self, obj):
        if hasattr(obj, 'profile'):
            return obj.profile.role
        return 'student'

    def get_avatar(self, obj):
        if hasattr(obj, 'profile'):
            return obj.profile.avatar
        return None

    def get_is_verified(self, obj):
        if hasattr(obj, 'profile'):
            return obj.profile.is_verified
        return False


class CategorySerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'type', 'icon', 'description', 'color', 'post_count']

    def get_post_count(self, obj):
        return obj.posts.count()


class CommentSerializer(serializers.ModelSerializer):
    author = AuthorSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'author', 'content', 'upvotes', 'created_at']
        read_only_fields = ['upvotes', 'created_at']


class PostSerializer(serializers.ModelSerializer):
    author = AuthorSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True, required=False
    )
    comment_count = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'title', 'content', 'author', 'category', 'category_id',
            'content_type', 'material_type',
            'university', 'department', 'course', 'year_level',
            'attachment_url', 'tags',
            'views', 'upvotes', 'downloads', 'is_pinned', 'is_verified',
            'comment_count', 'created_at', 'updated_at',
        ]
        read_only_fields = ['views', 'upvotes', 'downloads', 'is_pinned', 'is_verified', 'created_at', 'updated_at']

    def get_comment_count(self, obj):
        return obj.comments.count()

    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)
