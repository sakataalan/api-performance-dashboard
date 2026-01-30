const { SQSClient } = require('@aws-sdk/client-sqs');
const dotenv = require('dotenv');

dotenv.config()

const sqsClient = new SQSClient({ region:process.env.AWS_REGION });

module.exports = sqsClient 