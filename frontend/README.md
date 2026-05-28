# Opsany前端基础开发模板

前端代码不单独运行，部署时，构建成静态文件，然后放置在后端项目的static目录下，index.html需要放置在后端的templates/目录下。

## 目录结构

```
├── public/ # 静态资源
├── src/ # 源码目录
│ ├── api/ # api结构相关
│ ├── assets/ # 静态资源（图片、字体等）
│ ├── components/ # 公共组件
│ ├── config/ # 公共配置
│ ├── hooks/ # 公共hooks
│ ├── language/ # 多语言相关
│ ├── views/ # 页面视图
│ ├── router/ # 路由配置
│ ├── store/ # pinia 状态管理
│ ├── utils/ # 工具函数
│ ├── App.vue # 根组件
│ ├── main.js # 入口文件
│ ├── style.css # tailwindcss需要
├── .eslintrc-auto-import.json # vue自动导入依赖配置
├── index.html # 入口html
├── package.json # 项目信息及依赖
├── tailwind.config.js # tailwindcss 配置
├── vite.config.js # Vue Vite 配置
```

## 运行环境

> 项目使用Vite作为构建工具，需要[Node.js](https://nodejs.org/zh-cn)版本20+（本项目推荐的Node.js版本为v20.16.0），Node.js推荐直接使用[安装程序包](https://nodejs.org/zh-cn/download/prebuilt-installer)进行安装，或者使用[命令行](https://nodejs.org/zh-cn/download/package-manager)进行安装，更多事项可查看[Node.js官网](https://nodejs.org/zh-cn)。

> 使用安装程序无疑是最方便的，不过也可以使用以下命令进行安装Node.js。

### Node.js命令行安装

- Windows

```
# 安装 nvm-windows（Node.js 版本管理工具）
# 从 https://github.com/coreybutler/nvm-windows/releases 下载安装包并安装

# 安装并使用指定的 Node.js 版本
nvm install 20.16.0
nvm use 20.16.0

# 验证 Node.js 版本是否正确
node -v

# 验证 npm 版本是否正确
npm -v
```

- macOS/Linux

```
# 安装 nvm 工具（Node.js 版本管理工具）
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# 激活 nvm（或重新打开终端）
source ~/.bashrc

# 安装并使用指定的 Node.js 版本
nvm install 20.16.0
nvm use 20.16.0

# 验证 Node.js 版本是否正确
node -v

# 验证 npm 版本是否正确
npm -v
```

### 启动说明

由于菜单路由需要后台接口鉴权，所以本项目需配合后端服务使用，具体方式为：

> 1. 修改`src/config/defaultSetting.js`中第二行`code`的值，code为需要开发平台的唯一标识。
> 2. 修改`src/config/defaultSetting.js`中第三行`serviceAddress`的值，serviceAddress为本地后台服务地址。在开发环境下，比如你的后端服务(开发环境)为`https://192.168.1.2:8000/`那么`serviceAddress`的值也应该为`https://192.168.1.2:8000/`,此配置会在打包部署到线上后(生产环境)自动切换为当前域名。

#### 菜单配置说明

菜单管理可以通过统一权限平台-菜单管理进行设置，本平台有一级路由和二级路由，需要注意的是，地址、菜单标识、排序这三个字段要保持唯一性

- 创建平台

  > 进入菜单管理页面，点击右侧新建平台按钮，其中菜单名称为需要创建平台的名称，地址为平台地址，菜单标识为本平台的唯一code，排序为平台的排序，用户是否可见为用户是否可以看到此平台，具体可以参照下图
  > <br />
  > ![创建平台](./src/assets/readme/1.png)

- 创建菜单

  > 选中刚才创建的平台的那一列，点击右侧新建按钮，其中地址为前端需要的`路由path`，菜单标识为前端需要的`路由name`，所以无论如何请保证菜单标识、地址的唯一性。以概览页为例，新建菜单应该是下图，请注意排序字段，如果平台排序为1，那么平台下的菜单排序应该为1.x
  > <br />
  > ![创建菜单](./src/assets/readme/2.png)

- 创建一级菜单（RouteView，不可点击，仅做展示用）

  > 选中刚才创建的平台的那一列，点击右侧新建按钮，需要注意的是菜单标识必包含`RouteView`字符，如果有多个1级菜单，可以设置为RouteView1、RouteView2、...
  > <br />
  > ![创建菜单](./src/assets/readme/3.png)

- 创建二级菜单(二级路由)

  > 选中刚才创建的一级菜单，点击右侧新建按钮，其中地址为前端需要的`路由path`，菜单标识为前端需要的`路由name`，所以无论如何请保证菜单标识、地址的唯一性。请注意排序字段，如果一级菜单排序为1.1，那么一级菜单的菜单排序应该为1.1.x
  > <br />
  > ![创建菜单](./src/assets/readme/4.png)

- 按照示例顺序操作下来，最终的结果应该是这样的:
  <br />
  ![示例菜单](./src/assets/readme/5.png)

菜单新建完毕后，需要回到代码`src/router/generator-routers.js`中，除一级菜单(RouteView)不需要引入外，其他路由菜单关系在第26行添加代码引入,21行至25行为示例代码引入

- src/router/generator-routers.js
  <br />
  ![代码](./src/assets/readme/6.png)

### 快速启动

进入到 `frontend` 目录后执行命令：

> 安装依赖

```
npm install
```

> 启动开发服务器

```
# 需要确保后端项目已经启动，然后才能启动前端。
npm run serve
```

> 构建生产版本

```
npm run build
```