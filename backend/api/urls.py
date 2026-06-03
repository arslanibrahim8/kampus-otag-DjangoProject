from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TagViewSet, BadgeViewSet, UniversityViewSet, ExperienceViewSet

router = DefaultRouter()
router.register(r'tags', TagViewSet)
router.register(r'badges', BadgeViewSet)
router.register(r'universities', UniversityViewSet)
router.register(r'experiences', ExperienceViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
