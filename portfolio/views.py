from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from .models import Portfolio
from .utils import parse_resume
from django.utils import timezone
import tempfile
import json
import os

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def list_portfolios(request):
    items = request.user.portfolios.all()
    return Response([{
        "id": p.id,
        "title": p.title,
        "template": p.template,
        "data": p.data,
        "vercel_url": p.vercel_url,
    } for p in items])

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_portfolio(request):
    p = Portfolio.objects.create(
        user=request.user,
        title=request.data.get("title"),
        template=request.data.get("template", "modern"),
        data=request.data.get("data", {})
    )
    return Response({"id": p.id}, status=201)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def save_draft(request):
    print("eeeeeeee")
    try:
        # print(request.data.get("data"))
        # body = json.loads(request.data)
        body = request.data
        # print(request.data)

        data = body.get("data")
        template = body.get("template", "modern")


        print("ehhh")

        if not data:
            return Response({"error": "No data provided"}, status=400)

        # Create a new draft entry
        # print(type(request.user))
        portfolio = Portfolio.objects.create(
            user=request.user,
            data=data,
            title=f"Portfolio {len(request.user.portfolios.all()) + 1}",
            template=template,
            vercel_url=None,  # stays None until deployed
        )

        # print(portfolio)
        return Response({
            "id": portfolio.id,
            "status": "draft saved"
        }, status=201)

    except Exception as e:
        return Response({"error": str(e)}, status=500)



@api_view(["POST"])
@permission_classes([AllowAny])
def upload_resume(request):
    uploaded_file = request.FILES["resume"]

    # Write to a temp file so we can pass a path
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        for chunk in uploaded_file.chunks():
            tmp.write(chunk)
        tmp_path = tmp.name

    try:
        data = parse_resume(tmp_path)  # your existing function that takes a file path
    finally:
        os.remove(tmp_path)

    return Response(data)



