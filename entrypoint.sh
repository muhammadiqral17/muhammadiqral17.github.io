#!/bin/sh

cd /app
php artisan optimize

sleep 4

php artisan migrate

chown  www-data:www-data /app/storage/logs/laravel.log
supervisord -c /etc/supervisor/conf.d/supervisord.conf
