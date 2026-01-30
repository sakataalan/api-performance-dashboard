const sendMessage = require('../services/sqlService.js');
const uuid = require('crypto')

module.exports = (req, res, next) => {
    const begin = process.hrtime.bigint();

    res.on('finish', () => {

        const diff = process.hrtime.bigint() - begin;

        //converter para ms
        const timeToMS = Math.round((Number(diff) / 1000000).toString());

        const data = {
            id: uuid.randomUUID(),
            type: "PERFORMANCE_LOG",
            path: req.originalUrl,
            method: req.method,
            statusCode: res.statusCode,
            duration: `${timeToMS}ms`,
            timestamp: new Date().toISOString(),
        }

        sendMessage(data).catch((err) => {
            console.error("Erro ao enviar dados para a fila: ", err.message);
        });

        console.log(`[${req.method}] ${req.url} - Tempo de resposta: ${timeToMS}ms `);
        console.log(`Mensagem enviada - ID: ${data.id}`);
    })
    
    next();
}

