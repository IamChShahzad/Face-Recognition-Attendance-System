from flask import Flask, render_template, request, jsonify, redirect, url_for, session, Response
from flask_sqlalchemy import SQLAlchemy
# from flask_session import Session
from config import config
import os
import json
from attendance import face_attendance
import bcrypt
import csv
import logging
from flask_cors import CORS
import sqlite3
# from sql import add_students, retrieve_all_data, remove_student

app = Flask(__name__)
# CORS(app, supports_credentials=True, origins=['http://localhost:3000'])
CORS(app, supports_credentials=True)
# app.config['SECRET_KEY'] = 'your_secret_key'
app.secret_key = 'your_secret_key'
# app.config.update(
#     SESSION_COOKIE_SAMESITE='None',
#     SESSION_COOKIE_SECURE=True
# )
# app.config['SESSION_COOKIE_SAMESITE'] = 'None'
# app.config['SESSION_COOKIE_SECURE'] = True
# app.config['SESSION_TYPE'] = 'filesystem'  # You can also use 'redis' or other session types
# Session(app)
# CORS(app)
# app.config.from_object(config['development'])  # Change to 'production' as needed

# Session(app)

# sessions = []

@app.route('/')
def index():
    return render_template('index.html') 


def get_db_connection():
    db_path = os.path.join(os.path.dirname(__file__), 'main_database.db')
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    return conn


# @app.route('/login_me', methods=['GET'])
# def login_by_ali():
#     return render_template('index.html')



# users = {
#     "admin": "admin123",
#     "teacher": "teacher123",
#     "student": "student123"
# }


def check_password(hashed, password):
    return bcrypt.checkpw(password.encode('utf-8'), hashed)
def hash_password(password):
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed


def add_admin(username, password):
    hashed_password = hash_password(password)
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''INSERT INTO Admins (username, password)
                      VALUES (?, ?)''', (username, hashed_password))
    conn.commit()
    conn.close()


# add_admin('Shahzad', 'qwerty')

@app.route('/add_teacher', methods=['POST'])
def add_teacher():
    if request.method == 'POST':
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')
        name = data.get('name')
        hashed_password = hash_password(password)
        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute('''INSERT INTO Teachers (username, password, name, status)
                              VALUES (?, ?, ?, ?)''', (username, hashed_password, name, True))
            conn.commit()
            conn.close()
            return jsonify({'message': 'Teacher added successfully'}), 200
        except Exception as e:
            logging.error(f'Error adding teacher: {e}')
            return jsonify({'error': f'An error occurred: {e}'}), 500
# add_teacher('HOD', 'qwerty', 'Sir Shafiq')

@app.route('/remove_teacher', methods=['POST'])
def remove_teacher():
    
    data = request.get_json()
    teacher_id = data.get('teacher_id')

    if not teacher_id:
        return jsonify({'error': 'Teacher ID is required'}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('''DELETE FROM Teachers WHERE id = ?''', (teacher_id,))
        conn.commit()
        conn.close()

        if cursor.rowcount == 0:
            return jsonify({'error': 'Teacher not found'}), 404
        
        return jsonify({'message': 'Teacher removed successfully'}), 200
    except Exception as e:
        logging.error(f'Error removing teacher: {e}')
        return jsonify({'error': f'An error occurred: {e}'}), 500




@app.route('/assign_teacher', methods=['POST'])
def assign_teacher():
    if request.method == 'POST':
        data = request.get_json()
        teacher_id = data.get('teacher_id')
        subject_id = data.get('subject_id')
        program_id = data.get('program_id')
        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute('''INSERT INTO Teacher_Subjects (teacher_id, subject_id, program_id)
                              VALUES (?, ?, ?)''', (teacher_id, subject_id, program_id))
            conn.commit()
            conn.close()
            return jsonify({'message': 'Teacher assigned to subject and program successfully'}), 200
        except Exception as e:
            logging.error(f'Error assigning teacher: {e}')
            return jsonify({'error': f'An error occurred: {e}'}), 500




@app.route('/login', methods=['POST'])
def login():
    # data = request.form
    username = request.form.get('username')
    password = request.form.get('password')

    if not username or not password:
        return jsonify({"message": "Required filed missing."}), 401

    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''SELECT id, password FROM Admins WHERE username = ?''', (username,))
    admin_row = cursor.fetchone()
    if admin_row and check_password(admin_row['password'], password):
        # sessions.append(
        #     {'username' : username,
        #     'admin_id' : admin_row['id'],
        #     'role' : 'admin'}
        # )

        # session['username'] = username
        # session['admin_id'] = admin_row['id']
        # session['role'] = 'admin'
        
        
        # print(session['admin_id'])
        conn.close()
        return jsonify({"message": "Login successful", "username": username, "role": "admin", 'admin_id' : admin_row['id']}), 200

    cursor.execute('''SELECT id, password FROM Teachers WHERE username = ?''', (username,))
    teacher_row = cursor.fetchone()
    if teacher_row and check_password(teacher_row['password'], password):
        # sessions.append(
        #     {'username' : username,
        #     'teacher_id' : teacher_row['id'],
        #     'role' : 'teacher'}
        # )
        # session['username'] = username
        # session['teacher_id'] = teacher_row['id']
        # session['role'] = 'teacher'

        # print("Teacher ID", session['teacher_id'])
        conn.close()
        return jsonify({"message": "Login successful", "username": username, "role": "teacher", "teacher_id": teacher_row['id']}), 200


    cursor.execute('''SELECT password FROM student_check WHERE username = ?''', (username,))
    student_row = cursor.fetchone()
    if student_row and check_password(student_row['password'], password):
        return jsonify({"message": "Login successful", "username": username, "role": "student"}), 200

    conn.close()
    return jsonify({"message": "Invalid credentials"}), 401


    # if user and check_password(user['password'], password):
    #     session['username'] = username
    #     # session['role'] = user['role']

    # return jsonify({"message": "Login successful", "username": username}), 200
    conn.close()
    return jsonify({"message": "Invalid credentials"}), 401







# @app.route('/login', methods=['POST'])
# def login():
#     data = request.get_json()
#     username = data.get('username')
#     password = data.get('password')

#     if username in users and users[username] == password:
#         session['username'] = username
#         return jsonify({"message": "Login successful", "username": username}), 200
#     return jsonify({"message": "Invalid credentials"}), 401


@app.route('/session', methods=['GET'])
def check_session():
    username = session.get('username')
    role = session.get('role')
    teacher_id = session.get('teacher_id')
    admin_id = session.get('admin_id')



    if username and role:
       return jsonify({"username": session['username'], "role": session.get('role'), "teacher_id": session.get('teacher_id')}), 200
    else:
        return jsonify({"usernam": session['username'], "role": session.get('role'), "admin_id": session.get('admin_id')}), 401


# Route to handle the POST request for marking attendance
@app.route('/mark_attendance', methods=['POST'])
def mark_attendance():
    # if request.method == 'POST':
    sub_id = request.form.get('sub_id')
    teacher_id = request.form.get('teacher_id')
    admin_id = request.form.get('admin_id')
    

    # print(f'Admin ID: {admin_id}')  
    # print(f'Teacher ID: {teacher_id}')  
    
    if not any([teacher_id, admin_id]):
        return jsonify({'error': 'Unauthorized access'}), 403
    if teacher_id:
        try:
            conn = get_db_connection()
            cursor = conn.cursor()

            cursor.execute('''SELECT * FROM Teacher_Subjects WHERE teacher_id = ? AND subject_id = ?''',
                        (teacher_id, sub_id))
            assignment = cursor.fetchone()

            if assignment:
                    try:
                        face_attendance(sub_id)
                        return jsonify({'message': "Attendance marked successfully!"}), 200
                    except Exception as e:
                        logging.error(f'Error in face attendance marking: {e}')
                        # conn.close()
                        return jsonify({'error': f'An error occurred during attendance marking: {e}'}), 500
                        # else:
                        # return jsonify({'error': 'Subject ID is missing'}), 400
                
            else:    
                return jsonify({'error': 'Unauthorized access to this subject or select correct subject id'}), 403

                
            
        except Exception as e:
            logging.error(f'Error in mark_attendance: {e}')
            return jsonify({'error': f'An error occurred: {e}'}), 500


    
    if admin_id:
        try:
            conn = get_db_connection()
            cursor = conn.cursor()

            cursor.execute('''SELECT * FROM Subjects WHERE id = ?''', (sub_id,))
            program = cursor.fetchone()

            if  program:
                    try:
                        face_attendance(sub_id)
                        return jsonify({'message': "Attendance marked successfully!"}), 200
                    except Exception as e:
                        logging.error(f'Error in face attendance marking: {e}')
                            # conn.close()
                        return jsonify({'error': f'An error occurred during attendance marking: {e}'}), 500
                            # else:
                            # return jsonify({'error': 'Subject ID is missing'}), 400


            else:    
                return jsonify({'error': 'Unauthorized access to this program '}), 403

        except Exception as e:
            logging.error(f'Error in mark_attendance: {e}')
            return jsonify({'error': f'An error occurred: {e}'}), 500

    else:
        return jsonify({'error': 'Unauthorized access'}), 403

# def sub_id():
#     sub_id = request.form['sub_id']        

@app.route('/logout', methods=['POST'])
def logout():
    session.pop('username', None)
    session.pop('role', None)
    session.pop('teacher_id', None)
    return jsonify({"message": "Logged out"}), 200


# @app.route('/check_attendance', methods=['POST'])
# def check_attendance():
#     st_id = request.form.get('st_id')
#     if not st_id:
#         return jsonify({'error': 'Student ID is required'}), 400
    
#     try:
#         conn = get_db_connection()
#         cursor = conn.cursor()
#         cursor.execute('''SELECT * FROM Attendance WHERE st_id = ?''', (st_id,))
#         attendance_data = cursor.fetchall()
        
#         # Generate CSV file
#         csv_filename = f'attendance_report_{st_id}.csv'
#         with open(csv_filename, 'w', newline='') as csvfile:
#             fieldnames = ['id', 'subject_id', 'date', 'status']
#             writer = csv.DictWriter(csvfile, fieldnames=fieldnames)

#             writer.writeheader()
#             for row in attendance_data:
#                 writer.writerow({'id': row['id'], 'subject_id': row['subject_id'], 'date': row['date'], 'status': row['status']})
        
#         conn.close()
        
#         # Return the CSV file as response
#         return Response(
#             open(csv_filename, 'rb'),
#             mimetype="text/csv",
#             headers={"Content-disposition": f"attachment; filename={csv_filename}"}
#         )
#     except Exception as e:
#         return jsonify({'error': f'An error occurred: {e}'}), 500
#     finally:
#         if os.path.exists(csv_filename):
#             os.remove(csv_filename)


@app.route('/check_attendance', methods=['POST'])
def check_attendance():
    if request.method == 'POST':
        st_id = request.form['st_id']
        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute('''SELECT * FROM Attendance WHERE st_id = ?''', (st_id,))
            attendance_data = cursor.fetchall()
            conn.close()
            return jsonify({'attendance_data': [dict(row) for row in attendance_data]})
        except Exception as e:
            return jsonify({'error': f'An error occurred: {e}'})
        


@app.route('/generate_reports', methods=['POST'])
def generate_reports():
    data = request.get_json()
    attendance_data = data.get('attendance_data')

    try:
        # Generate a unique filename
        filename = 'attendance_report.csv'

        # Write attendance data to CSV file
        with open(filename, mode='w', newline='') as file:
            writer = csv.DictWriter(file, fieldnames=attendance_data[0].keys())
            writer.writeheader()
            writer.writerows(attendance_data)

        return jsonify({'message': 'Report generated successfully', 'filename': filename}), 200
    except Exception as e:
        return jsonify({'error': f'An error occurred: {e}'}), 500        


@app.route('/add_student', methods=['POST'])
def add_student():
    if request.method == 'POST':
        name = request.form['name']
        roll_no = request.form['roll_no']
        program_id = request.form['program_id']
        status = request.form.get('status', False)
        picture = request.files['picture']

        if picture:
            picture_data = picture.read()
        else:
            picture_data = None

        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute('''INSERT INTO Students (pid, name, roll_no, pic, status)
                              VALUES (?, ?, ?, ?, ?)''',
                           (program_id, name, roll_no, picture_data, status))
            conn.commit()
            conn.close()
            return jsonify({'success': True, 'message': 'Student added successfully'})
        except Exception as e:
            return jsonify({'success': False, 'message': f'An error occurred: {e}'})


@app.route('/add_program', methods=['POST'])
def add_program():
   
    data = request.get_json()
    name = data.get('name')
    status = data.get('status', True)  # Default status to True if not provided

    if not name:
        return jsonify({'error': 'Name is required'}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('''INSERT INTO Programs (name, status) VALUES (?, ?)''', (name, status))
        conn.commit()
        conn.close()
        return jsonify({'message': 'Program added successfully'}), 201
    except Exception as e:
        logging.error(f'Error adding program: {e}')
        return jsonify({'error': f'An error occurred: {e}'}), 500



@app.route('/add_subject', methods=['POST'])
def add_subject():
    
    data = request.get_json()
    pid = data.get('pid')
    name = data.get('name')
    status = data.get('status', True)  # Default status to True if not provided

    if not pid or not name:
        return jsonify({'error': 'Program ID and Name are required'}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('''INSERT INTO Subjects (pid, name, status) VALUES (?, ?, ?)''', (pid, name, status))
        conn.commit()
        conn.close()
        return jsonify({'message': 'Subject added successfully'}), 201
    except Exception as e:
        logging.error(f'Error adding subject: {e}')
        return jsonify({'error': f'An error occurred: {e}'}), 500





@app.route('/remove_student', methods=['POST'])
def remove_student():
    if request.method == 'POST':
        student_id = request.form['student_id']

        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute('''DELETE FROM Students WHERE id = ?''', (student_id,))
            conn.commit()
            conn.close()
            return jsonify({'message': 'Student removed successfully'})
        except Exception as e:
            logging.error(f'Error removing student: {e}')
            return jsonify({'error': f'An error occurred: {e}'}), 500








if __name__ == "__main__":
    app.run(debug=True, host='localhost', port=5000)
