from __future__ import absolute_import, unicode_literals
import os
from celery import Celery

from django.conf import settings

# 设置默认的 Django 设置模块
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'settings')
# celery -A proxy worker --loglevel=info
app = Celery('base')

# 使用 Django 的 settings 模块来配置 Celery 的设置
app.config_from_object('django.conf:settings', namespace='base')

# 自动发现所有已安装应用中的任务
app.autodiscover_tasks()
app.conf.broker_url = settings.CELERY_BROKER_URL
app.conf.result_backend = settings.CELERY_BROKER_URL
