# -*- coding: utf-8 -*-

from django.conf.urls import include
from django.contrib import admin
from django.urls import re_path

urlpatterns = [
    re_path(r'^admin/', admin.site.urls),
    re_path(r'^account/', include('blueapps.account.urls')),
    re_path(r'^', include('index.urls')),
    re_path(r'^api/base/v0_1/', include('base.urls')),
]
