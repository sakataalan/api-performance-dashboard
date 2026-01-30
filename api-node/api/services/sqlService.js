const { SendMessageCommand } = require('@aws-sdk/client-sqs');
const sqsClient = require('../../config/sqsClient');

const sendMessage = async (body) => {
    try {
        const command = new SendMessageCommand({
            QueueUrl: process.env.AWS_SQS_QUEUE_URL,
            MessageBody: JSON.stringify(body),
        });

        const response = await sqsClient.send(command);
        console.log(`Mensagem enviada - MessageId: ${response.MessageId}`);

        return response;
    } catch (error) {
        console.error("Erro ao enviar para o SQS: ", error);
        throw error;
    }
};

module.exports = sendMessage;