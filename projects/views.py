from rest_framework.decorators import api_view 
from rest_framework.response import Response
from rest_framework import status
from .serializers import ProjectSerializer, MaterialEntrySerializer
from django.http import HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.contrib.auth.models import User
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.status import HTTP_201_CREATED
from .models import Project, MaterialEntry
from .serializers import ProjectSerializer, MaterialEntrySerializer

# ✅ Home API
def home(request):
    return HttpResponse("<h1>Welcome to the Construction Management API</h1>")

@api_view(['POST'])
def save_project(request):
    serializer = ProjectSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def get_projects(request):
    projects = Project.objects.all()
    serializer = ProjectSerializer(projects, many=True)
    return JsonResponse({"projects": serializer.data})

@api_view(['GET'])
def get_project_by_id(request, id):
    project = get_object_or_404(Project, id=id)
    serializer = ProjectSerializer(project)
    return Response(serializer.data)

@api_view(['POST'])
def save_material_entry(request):
    if request.method == 'POST':
        serializer = MaterialEntrySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def get_material_entries_by_project(request, project_id):
    """ Retrieves material entries for a specific project, grouped by date """
    material_entries = MaterialEntry.objects.filter(project_id=project_id).order_by('-date', '-id')  # Order by date, then by ID
    serializer = MaterialEntrySerializer(material_entries, many=True)
    return Response(serializer.data)

class RegisterUserView(generics.CreateAPIView):
    permission_classes = [AllowAny]
    def post(self, request, *args, **kwargs):
        username = request.data.get("username")
        password = request.data.get("password")
        if username and password:
            user = User.objects.create_user(username=username, password=password)
            return Response({"message": "User created successfully"}, status=HTTP_201_CREATED)
        return Response({"error": "Invalid data"}, status=400)
    
