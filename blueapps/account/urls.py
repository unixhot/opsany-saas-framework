# -*- coding: utf-8 -*-
from django.urls import re_path

from blueapps.account import views

app_name = 'account'

urlpatterns = [
    re_path(r'^login_success/$', views.login_success, name="login_success"),
    re_path(r'^login_page/$', views.login_page, name="login_page"),
    re_path(r'^send_code/$', views.send_code_view, name="send_code"),
    re_path(r'^get_user_info/$', views.get_user_info, name="get_user_info")
]
