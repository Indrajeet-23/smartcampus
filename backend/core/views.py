
from django.http import JsonResponse
from django.utils import timezone
from django.contrib.auth import authenticate

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import Notice, PlacementDrive, StudentProfile, TeacherProfile


# Backend health check
def health(request):
    return JsonResponse({
        "status": "ok",
        "service": "Smart Campus ERP API",
        "server_time": timezone.now().isoformat()
    })


# Notices API
def notices(request):
    data = list(
        Notice.objects.order_by("-created_at").values(
            "id",
            "title",
            "message",
            "priority",
            "audience",
            "created_at"
        )
    )
    return JsonResponse(data, safe=False)


# Placements API
def placements(request):
    data = list(
        PlacementDrive.objects.order_by("deadline").values(
            "id",
            "company",
            "role",
            "package_lpa",
            "minimum_cgpa",
            "allowed_branches",
            "max_active_backlogs",
            "deadline"
        )
    )
    return JsonResponse(data, safe=False)


# Determine account role from database
def get_user_role(user):
    if user.is_superuser or user.is_staff:
        return "admin"

    teacher = TeacherProfile.objects.filter(user=user).first()

    if teacher:
        if teacher.is_hod:
            return "hod"
        return "teacher"

    if StudentProfile.objects.filter(user=user).exists():
        return "student"

    return None


# Login API
class LoginAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username", "").strip()
        password = request.data.get("password", "")
        requested_role = request.data.get("role", "").lower()

        if not username or not password or not requested_role:
            return Response(
                {"error": "Username, password and role are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        allowed_roles = ["student", "teacher", "hod", "admin"]

        if requested_role not in allowed_roles:
            return Response(
                {"error": "Invalid role."},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = authenticate(
            request=request,
            username=username,
            password=password
        )

        if user is None:
            return Response(
                {"error": "Invalid username or password."},
                status=status.HTTP_401_UNAUTHORIZED
            )

        actual_role = get_user_role(user)

        if actual_role is None:
            return Response(
                {"error": "No role or profile assigned to this account."},
                status=status.HTTP_403_FORBIDDEN
            )

        if actual_role != requested_role:
            return Response(
                {"error": "This account is not authorized for the selected role."},
                status=status.HTTP_403_FORBIDDEN
            )

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Login successful.",
            "token": token.key,
            "username": user.username,
            "role": actual_role
        }, status=status.HTTP_200_OK)


# Logout API
class LogoutAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.user.auth_token.delete()

        return Response({
            "message": "Logout successful."
        }, status=status.HTTP_200_OK)
