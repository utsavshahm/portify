from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate, login, logout
from django.shortcuts import render

def dashboard(request):
    return render(request, "accounts/dashboard.html")

@api_view(["POST"])
def signup(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({"error": "Missing fields"}, status=400)

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username taken"}, status=400)

    user = User.objects.create_user(username=username, password=password)
    return Response({"message": "User created"}, status=201)

@api_view(["POST"])
def login_view(request):
    username = request.data.get("username")
    password = request.data.get("password")
    user = authenticate(request, username=username, password=password)
    if user is not None:
        login(request, user)  # Django session auth
        return Response({"message": "Logged in"})
    return Response({"error": "Invalid credentials"}, status=400)


@api_view(["POST"])
def logout_view(request):
    print("helelelele")
    logout(request)  # clears session
    response = Response({"message": "Logged out successfully"})
    return response


@api_view(["POST"])
def check_username(request):
    username = request.data.get("username", "").strip()
    if not username:
        return Response({"available": False}, status=400)
    
    exists = User.objects.filter(username=username).exists()
    return Response({"available": not exists})

from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["GET"])
def get_user_data(request):
    user = request.user
    user_portfolios = user.portfolios.all()

    user_data = {
        "name": user.username,
        "portfolios": []
    }

    for i, portfolio in enumerate(user_portfolios, start=1):
        user_data["portfolios"].append({
            "id": i,
            "resume_data": portfolio.data,
            "title": portfolio.title,
            "url": portfolio.vercel_url,
            "last_updated": portfolio.updated_at
        })
    return Response({"data" : user_data}, status=200)
