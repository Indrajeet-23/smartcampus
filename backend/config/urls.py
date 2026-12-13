
from django.contrib import admin
from django.urls import path

from core.views import (
    health,
    notices,
    placements,
    LoginAPIView,
    LogoutAPIView
)

urlpatterns = [
    path("admin/", admin.site.urls),

    # Public APIs
    path("api/health/", health),
    path("api/notices/", notices),
    path("api/placements/", placements),

    # Authentication APIs
    path("api/login/", LoginAPIView.as_view()),
    path("api/logout/", LogoutAPIView.as_view()),
]
