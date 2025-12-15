FROM agoenxz21/lrvl12:8.4

RUN apk update && \
    apk add --no-cache nodejs npm && \
    rm -rf /var/cache/apk/*

ENV COMPOSER_ALLOW_SUPERUSER=1 \
    OCTANE_SERVER=0.0.0.0:8080
# Menetapkan direktori kerja
WORKDIR /app

# Salin kode aplikasi ke dalam container
COPY . /app
#COPY ./php.ini /usr/local/etc/php/conf.d/php.ini

# Atur kepemilikan file dan instal dependensi Composer
RUN chown -R www-data:www-data /app
RUN rm -rf /app/composer.lock
RUN git config --global --add safe.directory /app

# Install all composer dependencies including octane and roadrunner
RUN composer require laravel/octane spiral/roadrunner-cli
RUN composer install --no-dev --optimize-autoloader
RUN php artisan octane:install --server=roadrunner
RUN npm install
RUN npm run build

COPY ./.env.example /app/.env

COPY ./supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Generate key Laravel dan optimasi aplikasi
RUN php artisan key:generate
RUN php artisan config:clear

COPY ./entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh

# Entrypoint untuk menjalankan aplikasi
ENTRYPOINT ["sh", "/app/entrypoint.sh"]
