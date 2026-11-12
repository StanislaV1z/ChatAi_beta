#!/bin/sh

mkdir -p /backups

while true; do
    mongodump --host mongo --port 27017 -u "${MONGO_USER}" -p "${MONGO_PASS}" --authenticationDatabase admin --archive="/backups/backup_$(date +%Y-%m-%d).gz" --gzip

    find /backups -type f -mtime +7 -delete

    sleep 86400
done