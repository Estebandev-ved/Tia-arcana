import urllib.request
import json
import urllib.error

url = 'http://localhost:8080/api/auth/login'
data = {'email': 'admin@latiarcana.com', 'password': 'Admin123!'}
headers = {'Content-Type': 'application/json'}

print(f"Testing login to {url} with user {data['email']}")

try:
    req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers=headers)
    with urllib.request.urlopen(req) as response:
        print(f"Status: {response.status}")
        response_body = response.read().decode('utf-8')
        print(f"Response: {response_body}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code}")
    print(e.read().decode('utf-8'))
except Exception as e:
    print(f"Error: {e}")
