import os
import zipfile
import boto3

LAMBDA_NAME = 'sqs-to-dynamodb'
FILES_TO_ZIP = ['lambda_function.py']
ZIP_NAME = 'lambda.zip'

def deploy():
    with zipfile.ZipFile(ZIP_NAME, 'w') as f:
        for file in FILES_TO_ZIP:
            f.write(file)
    
    lambda_client = boto3.client('lambda')

    with open(ZIP_NAME, 'rb') as f:
        zipped_code = f.read()

    response = lambda_client.update_function_code(
        FunctionName=LAMBDA_NAME,
        ZipFile=zipped_code
    )

    print(f"Status: {response['LastUpdateStatus']}")

    os.remove(ZIP_NAME)

if __name__ == '__main__':
    deploy()