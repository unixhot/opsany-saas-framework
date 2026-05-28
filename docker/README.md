# 生产环境启动

请注意生产环境采用Docker容器的方式运行，开发和测试使用PaaSAgent进行运行。

请将该目录下所有文件中的SAAS_CODE修改为应用的标识即可直接使用。该目录是一个完整的生产SAAS运行的案例。请注意文件名称也需要修改。

- llmops-nginx.conf
- llmops-supervisor.ini
- llmops-uwsgi.ini

这样可以保证所有的SAAS的配置文件命名一致，编写部署脚本也更容易实现查找替换。

## 生成环境SaaS启动步骤

生成环境新开发SaaS的完整步骤，请参考部署脚本，PaaS项目中的install/saas-ce-install.sh。

- 1.在PaaS中注册新开发的SaaS应用

OpsAny官方提供了注册脚本，该脚本安装的时候会复制进opsany-paas-websocket容器，该容器中有Python相关环境。

脚本需要以下参数：

- paas_domain(平台登录地址)
- username(用户名，默认admin)
- password（用户密码）
- saas_app_code(SaaS的标识)
- saas_app_name(SaaS的名称)
- saas_app_version(SaaS的版本)
- saas_app_secret_key（SaaS的Secret Key，可以使用 uuid 命令生成。）

```
docker exec opsany-paas-websocket /bin/sh -c "python3 /opt/opsany/saas/register_online_saas.py --paas_domain https://${DOMAIN_NAME} --username admin --password ${ADMIN_PASSWORD} --saas_app_code rbac --saas_app_name 统一权限 --saas_app_version ${SAAS_VERSION} --saas_app_secret_key ${RBAC_SECRET_KEY}"
```

- 2.创建数据库，生成配置文件。

数据库的创建可以参考下面命令：

```
export MYSQL_PWD=${MYSQL_ROOT_PASSWORD}
mysql -h "${MYSQL_SERVER_IP}" -P ${MYSQL_SERVER_PORT} -u root -e "create database rbac DEFAULT CHARACTER SET utf8 COLLATE utf8_general_ci;"
mysql -h "${MYSQL_SERVER_IP}" -P ${MYSQL_SERVER_PORT} -u root -e "CREATE USER 'rbac'@'%' identified by "\"${MYSQL_OPSANY_RBAC_PASSWORD}\"";"
mysql -h "${MYSQL_SERVER_IP}" -P ${MYSQL_SERVER_PORT} -u root -e "grant all on rbac.* to rbac@'%';"
```

配置文件的更新可以参考saas-ce-install.sh脚本，首先在install/config/opsany-saas/下面放置配置文件的模版。在安装的时候通过sed查找替换为生产环境。


- 3.启动容器。

```
INSTALL_PATH="/opt/opsany"
PAAS_DOCKER_REG="registry.cn-beijing.aliyuncs.com/opsany"
mkdir -p ${INSTALL_PATH}/logs/SAAS_CODE

docker run -d --restart=always --name opsany-saas-ce-SAAS_CODE \
       -p 7014:80 \
       -v ${INSTALL_PATH}/conf/opsany-saas/SAAS_CODE/SAAS_CODE-supervisor.ini:/etc/supervisord.d/SAAS_CODE.ini \
       -v ${INSTALL_PATH}/conf/opsany-saas/SAAS_CODE/SAAS_CODE-uwsgi.ini:/opt/opsany/uwsgi/SAAS_CODE.ini \
       -v ${INSTALL_PATH}/conf/opsany-saas/SAAS_CODE/SAAS_CODE-init.py:/opt/opsany/SAAS_CODE/config/__init__.py \
       -v ${INSTALL_PATH}/conf/opsany-saas/SAAS_CODE/SAAS_CODE-prod.py:/opt/opsany/SAAS_CODE/config/prod.py \
       -v ${INSTALL_PATH}/conf/opsany-saas/SAAS_CODE/SAAS_CODE-nginx.conf:/etc/nginx/http.d/default.conf \
       -v ${INSTALL_PATH}/logs/SAAS_CODE:/opt/opsany/logs/SAAS_CODE \
       -v /etc/localtime:/etc/localtime:ro \
       ${PAAS_DOCKER_REG}/opsany-saas-ce-SAAS_CODE:1.7.0
```

- 4.增加 OpenResty 配置

新开发的 SaaS 上线运行需要在 OpenResty 增加相关的 Nginx 配置，可以参考install/conf/nginx-conf.d/opsany_paas.conf

主要添加的地方有两处：

```
# 配置upstream

upstream SAAS_RBAC {
    server LOCAL_IP:7001 max_fails=1  fail_timeout=30s;
}

# 配置location

location ~ ^/o/SAAS_CODE/ {
        proxy_pass http://SAAS_CODE;
        proxy_pass_header Server;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Scheme $scheme;
        proxy_set_header Host $http_host;
        proxy_redirect off;
        proxy_read_timeout 600;
    }
```

最后，你可以参考saas-ce-install.sh 脚本，把以上的步骤全部编写成一个脚本，一键部署，同时还可以参考opsany-ce-update.sh的更新脚本，增加该SaaS的更新，这样一切就绪。

---
