import json
from lambda_function import lambda_handler

def test_lambda_handler():
    fake_event = 'tests/event.json'
    with open(fake_event, 'r', encoding='utf-8') as f:
        data = json.load(f)

    response = lambda_handler(data, None)

    assert response["statusCode"] == 200
    assert "body" in response
  