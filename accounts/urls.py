from django.urls import path
from .views import signup, login_view, check_username, dashboard, get_user_data, logout_view

urlpatterns = [
    path("signup/", signup),
    path("login/", login_view),
    path("get_user_data/", get_user_data),
    path("check-username/", check_username),
    path("dashboard/", dashboard),
    path("logout/", logout_view),

]
