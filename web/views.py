from django.shortcuts import render

def home(request):
    return render(request, "web/index.html")

def review(request):
    return render(request, "web/review.html")

def preview(request):
    return render(request, "web/preview.html")

def account(request):
    return render(request, "web/account.html")

def template_preview(request):
    
    return render(request, "portfolio_templates/modern.html")
    