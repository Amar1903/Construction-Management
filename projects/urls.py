from django.urls import path 
from .views import (
    get_project_by_id, 
    save_project, 
    get_projects, 
    save_material_entry, 
    get_material_entries_by_project, 
    RegisterUserView
)
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [

    path('api/save/', save_project, name="save_project"),  
    path('api/projects/', get_projects, name="get_projects"),  
    path('api/projects/<int:id>/', get_project_by_id, name="get_project"),

   path('api/material-entry/save/', save_material_entry, name="save_material_entry"),
    path('api/material-entry/<int:project_id>/', get_material_entries_by_project, name="get_material_entries_by_project"),

    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/register/", RegisterUserView.as_view(), name="register"),
]
