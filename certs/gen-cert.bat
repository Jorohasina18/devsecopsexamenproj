@echo off
cd /d C:\Users\Yaz Man 20\Downloads\flux-temps\certs
openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout tls.key -out tls.crt -config openssl.cnf -extensions v3_req