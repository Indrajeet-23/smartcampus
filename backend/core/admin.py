from django.contrib import admin
from .models import Department, StudentProfile, TeacherProfile, Notice, PlacementDrive

admin.site.register(Department)
admin.site.register(StudentProfile)
admin.site.register(TeacherProfile)
admin.site.register(Notice)
admin.site.register(PlacementDrive)
