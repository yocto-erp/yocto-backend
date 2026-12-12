# Generate JWT Private/Public Key
 - openssl genrsa -out yocto.pem 2048
 - openssl rsa -in yocto.pem -pubout -out yocto-public.pem
