from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("review/", views.review, name="review"),
    path("preview/", views.preview, name="preview"),
    path("account/", views.account, name="account"),
    path("preview/modern/", views.template_preview, name="template_preview"),
]
