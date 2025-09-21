from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from flask_mysqldb import MySQL
from flask_cors import CORS
import re


app = Flask(__name__)
app.secret_key = 'secret123'
CORS(app)

#start login and logout code
# MySQL Config
app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = 'root'
app.config['MYSQL_DB'] = 'assets'

mysql = MySQL(app)

# DB connection function
def get_db_connection():
    return mysql.connection

@app.route('/')
def home():
    return redirect(url_for('register'))

@app.route('/register', methods=['GET', 'POST'])
def register():
    msg = ''
    if request.method == 'POST':
        username = request.form['username']
        email = request.form['email']
        password = request.form['password']
        cursor = mysql.connection.cursor()
        cursor.execute('SELECT * FROM users WHERE email = %s', (email,))
        account = cursor.fetchone()
        if account:
            msg = 'Account already exists!'
        elif not re.match(r'[^@]+@[^@]+\.[^@]+', email):
            msg = 'Invalid email address!'
        else:
            cursor.execute('INSERT INTO users (username, email, password) VALUES (%s, %s, %s)', (username, email, password))
            mysql.connection.commit()
            return redirect(url_for('login'))
    return render_template('register.html', msg=msg)

@app.route('/login', methods=['GET', 'POST'])
def login():
    msg = ''
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']
        cursor = mysql.connection.cursor()
        cursor.execute('SELECT * FROM users WHERE email = %s AND password = %s', (email, password))
        user = cursor.fetchone()
        if user:
            session['loggedin'] = True
            session['username'] = user[1]
            return redirect(url_for('dashboard'))
        else:
            msg = 'Incorrect credentials!'
    return render_template('login.html', msg=msg)

@app.route('/dashboard')
def dashboard():
    if 'loggedin' in session:
        return render_template('dashboard.html', username=session['username'])
    return redirect(url_for('login'))

@app.route('/logout')
def logout():
    session.pop('loggedin', None)
    session.pop('username', None)
    return redirect(url_for('login'))
#end code login and logout


#sidebar,header,content
@app.route("/home")
def home_dashboard():
    return render_template("dashboard.html")

#assets list
@app.route("/asset-list")
def asset_list():
    return render_template("asset_list.html")


#form add new assets
@app.route("/add-asset", methods=["POST"])
def add_asset():
    data = request.get_json()
    hostname = data.get("hostname")
    username = data.get("username")
    ip = data.get("ip")
    port = data.get("port")
    os = data.get("os")

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO assetstable (hostname, username, ip, port, os)
        VALUES (%s, %s, %s, %s, %s)
    ''', (hostname, username, ip, port, os))
    conn.commit()
    cursor.close()

    return jsonify({"success": True, "message": "Asset added successfully"})

@app.route("/get-assets", methods=["GET"])
def get_assets():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT hostname, username, ip, port, os FROM assetstable")
    rows = cursor.fetchall()
    cursor.close()

    assets = []
    for row in rows:
        assets.append({
            "hostname": row[0],
            "username": row[1],
            "ip": row[2],
            "port": row[3],
            "os": row[4]
        })
        
    return jsonify(assets)

#equipment
@app.route('/equipment')
def equipment():
    return render_template('equipment.html')

#real estate
@app.route('/real-estate')
def real_estate():
    return render_template('real_estate.html')

#Digital Assets
@app.route('/digital-assets')
def digital_assets():
    return render_template('digital_assets.html')

#Vehicles
@app.route('/vehicles')
def vehicles():
    return render_template('vehicles.html')

#laptop category store mySQL
@app.route('/add-category', methods=['POST'])
def add_category():
    try:
        data = request.get_json()
        category_name = data.get('category')
        cur = mysql.connection.cursor()
        cur.execute("INSERT INTO cardcategory (category) VALUES (%s)", (category_name,))
        mysql.connection.commit()
        cur.close()
        return jsonify({'message': 'Category added successfully'})
    except Exception as e:
        print("Error:", e)
        return jsonify({'error': str(e)}), 500

#laptop category show assets list table
@app.route('/get-assets-with-category', methods=['GET'])
def get_assets_with_category():
    try:
        cur = mysql.connection.cursor()
        cur.execute("SELECT id, category FROM cardcategory")
        rows = cur.fetchall()
        columns = [desc[0] for desc in cur.description]
        result = [dict(zip(columns, row)) for row in rows]
        cur.close()
        return jsonify(result)
    except Exception as e:
        print("Error:", e)
        return jsonify({'error': str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
