import socket
import json
import mysql.connector

# MySQL setup
conn = mysql.connector.connect(
    host='localhost',
    user='root',
    password='root',
    database='assets'
)
cursor = conn.cursor()
cursor.execute('''
    CREATE TABLE IF NOT EXISTS assetstable (
        hostname VARCHAR(255),
        username VARCHAR(255),
        ip VARCHAR(255),
        port VARCHAR(10),
        os VARCHAR(255)
    )
''')
conn.commit()

# Socket server setup
HOST = 'localhost'
PORT = 5050

server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server.bind((HOST, PORT))
server.listen(5)
print(f"Server listening on {HOST}:{PORT}")

while True:
    client_conn, addr = server.accept()
    print(f"Connected by {addr}")
    data = client_conn.recv(1024).decode()

    try:
        asset_data = json.loads(data)
        print("Received Data:", asset_data)

        cursor.execute('''
    INSERT INTO assetstable (hostname, username, ip, port, os)
    VALUES (%s, %s, %s, %s, %s)
''', (asset_data["hostname"], asset_data["username"], asset_data["ip"], asset_data["port"], asset_data["os"]))
        conn.commit()

        client_conn.send(b"Data received and stored in MySQL.")
    except Exception as e:
        print("Error:", e)
        client_conn.send(b"Error saving data.")

    client_conn.close()