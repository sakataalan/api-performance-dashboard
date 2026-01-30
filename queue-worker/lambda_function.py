import json
import boto3
import os

dynamodb = boto3.resource('dynamodb')

TABLE_NAME = os.environ.get('DYNAMODB_TABLE', 'API_PERFORMANCE_LOG')
table = dynamodb.Table(TABLE_NAME)

def lambda_handler(event, context):
    print(event['Records'])

    for record in event['Records']:
        try:
            payload = json.loads(record['body'])
            
            print(f"Processando mensagem ID: {record['messageId']}")
            item = {
                'id': payload.get('id'),
                'type': payload.get('type'),
                'path': payload.get('path'),
                'method': payload.get('method'),
                'statusCode': payload.get('statusCode'),
                'duration': payload.get('duration'), 
                'timestamp': payload.get('timestamp'),
                'source': 'sqs-worker'
            }

            table.put_item(Item=item)
            print("Teste de deploy 2")
        except Exception as e:
            print(f"Erro ao processar mensagem {record['messageId']}: {str(e)}")
    
    return {
        'statusCode': 200,
        'body': json.dumps('Processamento concluido'),
    }


