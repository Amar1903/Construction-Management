from django.contrib import admin
from .models import Project, MaterialEntry

admin.site.register(Project)
admin.site.register(MaterialEntry)  # Register MaterialEntry model so it's viewable in Django admin
