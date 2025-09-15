# portfolio/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path("", views.list_portfolios, name="list_portfolios"),
    path("create/", views.create_portfolio, name="create_portfolio"),
    path("save/", views.save_draft, name="save_draft"),
    path("upload-resume/", views.upload_resume, name="upload_resume"),
]
