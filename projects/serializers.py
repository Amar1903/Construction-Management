from rest_framework import serializers 
from .models import Project, MaterialEntry

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = '__all__'  # Includes all project fields

# Serializer for MaterialEntry model
class MaterialEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = MaterialEntry
        fields = '__all__'
