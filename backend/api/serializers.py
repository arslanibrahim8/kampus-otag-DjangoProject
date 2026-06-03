from rest_framework import serializers
from .models import Tag, Badge, University, Experience

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = '__all__'

class BadgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Badge
        fields = '__all__'

class UniversitySerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)

    class Meta:
        model = University
        fields = '__all__'

class ExperienceSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    badge = BadgeSerializer(read_only=True)
    
    class Meta:
        model = Experience
        fields = '__all__'
