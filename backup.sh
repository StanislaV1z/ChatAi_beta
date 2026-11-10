#!/bin/sh

mkdir -p ~/backups

while true; do
    docker exec chatia-mongo mongodump -u admin -p admin123 --authenticationDatabase admin --archive --gzip > ~/backups/backup_$(date +%F).gz

    find ~/backups -mtime +7 -delete

    sleep 86400
done