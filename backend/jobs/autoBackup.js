const { exec } = require('child_process');
const AWS = require('aws-sdk');
const cron = require('node-cron');
const s3 = new AWS.S3({ accessKeyId: process.env.AWS_ACCESS_KEY, secretAccessKey: process.env.AWS_SECRET_KEY });
cron.schedule('0 2 * * *', () => {
  const filename = `backup_${new Date().toISOString().slice(0,10)}.sql`;
  exec(`pg_dump ${process.env.DB_NAME} > ${filename}`, (err) => {
    if (!err) {
      s3.upload({ Bucket: process.env.AWS_BUCKET, Key: filename, Body: require('fs').createReadStream(filename) }, (err, data) => console.log(err || 'Backup uploaded'));
    }
  });
});