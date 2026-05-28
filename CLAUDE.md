# CLAUDE.md - OpsAny SaaS 开发框架

## 项目概述

OpsAny SaaS 开发框架，基于蓝鲸 PaaS 的 SaaS 应用，提供统一认证、统一权限、消息通知等功能。

## 技术栈

- **后端**: Django + Python 3.12，蓝鲸 PaaS SaaS 开发框架
- **前端**: Vue 3 + Vite + Ant Design Vue + TailwindCSS
- **路由**: vue-router + 动态路由生成
- **状态管理**: Pinia
- **国际化**: vue-i18n
- **异步任务**: Celery + Redis

## 项目结构

```
.
├── config/                    # 应用配置目录
│   ├── __init__.py          # APP_CODE, SECRET_KEY, BK_URL 等核心配置
│   ├── dev.py              # 本地开发配置
│   ├── stag.py             # 预发布配置
│   └── prod.py             # 生产配置
├── base/                     # 主应用目录
│   ├── models.py           # 数据库模型（含基础用户表）
│   ├── views.py           # Views
│   ├── urls.py            # 路由
│   └── base_views.py      # 头部相关接口（菜单、导航、消息等）
├── blueapps/                 # 框架核心模块
│   └── account/          # 统一认证模块
├── frontend/                  # 前端 Vue 3 项目
│   ├── src/
│   │   ├── api/         # API 接口
│   │   ├── router/     # 路由配置
│   │   ├── store/      # Pinia 状态管理
│   │   ├── views/      # 页面视图
│   │   ├── components/ # 公共组件
│   │   ├── config/     # 公共配置
│   │   ├── hooks/      # 公共 Hooks
│   │   ├── language/   # 多语言相关
│   │   ├── utils/      # 工具函数
│   │   └── assets/     # 静态资源
│   └── vite.config.js  # Vite 配置
```

## 关键文件

- `settings.py` - Django 主配置
- `urls.py` - Django 主路由
- `config/__init__.py` - 核心配置（APP_CODE、SECRET_KEY、BK_URL）
- `config/dev.py` - 本地开发配置（数据库、Token）
- `base/views.py` - 主应用 Views
- `frontend/src/utils/request.js` - HTTP 请求封装
- `frontend/src/config/defaultSetting.js` - 前端基础配置

## 环境要求

### 后端
- Python 3.12+
- Django 4.2+
- Redis（Celery 使用）

### 前端
- Node.js 20+（推荐 v20.16.0）
- npm 9+

## 开发命令

```bash
# 后端运行
python manage.py runserver 127.0.0.1:8888

# 数据迁移
python manage.py makemigrations
python manage.py migrate

# 前端开发
cd frontend
npm install
npm run serve

# 前端构建
npm run build
```

## 本地配置

本地敏感配置可在 `config/dev.py` 或新建 `local_settings.py` 中配置，多人开发时可将 `local_settings.py` 加入 `.gitignore`。

前端配置修改 `frontend/src/config/defaultSetting.js`：
- `code`: 平台唯一标识
- `serviceAddress`: 后端服务地址（开发环境使用）

## 菜单配置说明

动态菜单由后端统一权限平台管理，前端通过后端接口获取菜单数据并动态生成路由。

### 菜单创建规则

1. **平台（一级路由）**：菜单标识包含平台唯一 code
2. **一级菜单（RouteView）**：仅做分组展示用，菜单标识必须包含 `RouteView` 字符
3. **二级菜单**：具体功能页面，地址对应前端路由 path，菜单标识对应路由 name

### 路由注册

在 `frontend/src/router/generator-routers.js` 中引入页面组件（除 RouteView 外）。

## 注意事项

1. 动态菜单由后端提供，经统一权限过滤
2. 前端路由使用动态生成，需与后端菜单对���
3. CSRF token 处理已在 `frontend/src/utils/request.js` 中集成
4. 前端需配合后端服务使用，确保后端服务已启动