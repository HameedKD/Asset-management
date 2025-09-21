import socket
import json

data = {
    "hostname": "my-server",
    "username": "admin",
    "ip": "192.168.1.1",
    "port": "22",
    "os": "Linux"
}

HOST = 'localhost'
PORT = 5050

client = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
client.connect((HOST, PORT))
client.send(json.dumps(data).encode())

response = client.recv(1024)
print("Server Response:", response.decode())
client.close()
