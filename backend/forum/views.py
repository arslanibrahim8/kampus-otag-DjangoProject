from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Category, Post, Comment
from .serializers import CategorySerializer, PostSerializer, CommentSerializer


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.select_related('author', 'author__profile', 'category').all()
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'content', 'university', 'department', 'course']
    ordering_fields = ['created_at', 'upvotes', 'views']
    ordering = ['-created_at']

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        content_type = self.request.query_params.get('content_type')
        university = self.request.query_params.get('university')
        department = self.request.query_params.get('department')
        year_level = self.request.query_params.get('year_level')

        if category:
            qs = qs.filter(category__slug=category)
        if content_type:
            qs = qs.filter(content_type=content_type)
        if university:
            qs = qs.filter(university__icontains=university)
        if department:
            qs = qs.filter(department__icontains=department)
        if year_level:
            qs = qs.filter(year_level=year_level)
        return qs

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views += 1
        instance.save(update_fields=['views'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def upvote(self, request, pk=None):
        post = self.get_object()
        post.upvotes += 1
        post.save(update_fields=['upvotes'])
        return Response({'upvotes': post.upvotes})

    @action(detail=True, methods=['get', 'post'])
    def comments(self, request, pk=None):
        post = self.get_object()
        if request.method == 'GET':
            comments = post.comments.select_related('author', 'author__profile').all()
            return Response(CommentSerializer(comments, many=True).data)
        serializer = CommentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(post=post, author=request.user)
        return Response(serializer.data, status=201)
