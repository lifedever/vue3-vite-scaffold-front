#导入nginx镜像
FROM registry.cn-hangzhou.aliyuncs.com/noyi/nginx:1.0.0
MAINTAINER gefangshuai <gefangshuai@163.com>
#把当前打包工程的html复制到虚拟地址
COPY dist/ /usr/share/nginx/html/
ADD default.conf /etc/nginx/conf.d/
RUN /bin/sh -c 'echo docker nginx start finish!'
