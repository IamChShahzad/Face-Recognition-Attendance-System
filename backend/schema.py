import sqlite3
import bcrypt
import os


db_path = os.path.join(os.path.dirname(__file__), 'main_database.db')
conn=sqlite3.connect(db_path)
cursor = conn.cursor()

def check_password(hashed, password):
    return bcrypt.checkpw(password.encode('utf-8'), hashed)
def hash_password(password):
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed




"""
# Create Admins Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Admins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE,
                password BLOB
             )''')

# Create Teachers Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Teachers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE,
                password BLOB,
                name TEXT,
                status BOOLEAN
             )''')


"""
# cursor.execute('''CREATE TABLE IF NOT EXISTS student_check (
#                id INTEGER PRIMARY KEY AUTOINCREMENT,
#                 username TEXT UNIQUE, 
#                 password BLOB,
#                 status BOOLEAN)''')
# password = 'qwerty'
# password_1 = hash_password(password)
# username= 'student'
# status = True
# hashed_password = hash_password(password)
# cursor.execute('''INSERT INTO student_check (username,password,status) VALUES (?,?,?)''' , (username,password_1,status))

"""
# Create Program_Subjects Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Program_Subjects (
                 program_id INTEGER,
                 subject_id INTEGER,
                 FOREIGN KEY(program_id) REFERENCES Programs(id),
                 FOREIGN KEY(subject_id) REFERENCES Subjects(id),
                 PRIMARY KEY(program_id, subject_id)
              )''')



# Create Teacher_Subjects Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Teacher_Subjects (
                teacher_id INTEGER,
                program_id INTEGER,
                subject_id INTEGER,
                FOREIGN KEY(teacher_id) REFERENCES Teachers(id),
                FOREIGN KEY(program_id) REFERENCES Programs(id),
                FOREIGN KEY(subject_id) REFERENCES Subjects(id),
                PRIMARY KEY(teacher_id, program_id, subject_id)
             )''')


"""

"""

def hash_password(password):
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed

def add_admin(username, password):
    hashed_password = hash_password(password)
    db_path = os.path.join(os.path.dirname(__file__), 'main_database.db')
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.execute('''INSERT INTO Admins (username, password)
                      VALUES (?, ?)''', (username, hashed_password))
    conn.commit()
    conn.close()
"""
# # Example usage
# add_admin('Shahzad', 'qwerty')

# def add_teacher(username, password, name):
#     hashed_password = hash_password(password)
#     db_path = os.path.join(os.path.dirname(__file__), 'main_database.db')
#     conn = sqlite3.connect(db_path)
#     cursor = conn.cursor()
#     cursor.execute('''INSERT INTO Teachers (username, password, name, status)
#                       VALUES (?, ?, ?, ?)''', (username, hashed_password, name, True))
#     conn.commit()
#     conn.close()

# add_teacher('HOD', 'qwerty', 'Sir Shafiq')





"""
# Create Students Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Students (
                id INTEGER PRIMARY KEY,
                pid INTEGER,
                name TEXT,
                roll_no INTEGER,
                pic BLOB,
                status BOOLEAN,
                FOREIGN KEY(pid) REFERENCES Programs(id)
             )''')"""
"""
# Create Subjects Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Subjects (
                id INTEGER PRIMARY KEY, pid INTEGER, name Text, status BOOLEAN,
                FOREIGN KEY(pid) REFERENCES Programs(id)
             )''')"""
"""
# # Create Programs Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Programs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT UNIQUE, status BOOLEAN
             )''')

# # Create Program_Subjects Table
# cursor.execute('''CREATE TABLE IF NOT EXISTS Program_Subjects (
#                 program_id INTEGER,
#                 subject_id INTEGER,
#                 FOREIGN KEY(program_id) REFERENCES Programs(program_id),
#                 FOREIGN KEY(subject_id) REFERENCES Subjects(subject_id),
#                 PRIMARY KEY(program_id, subject_id)
#              )''')
"""

"""
# Create Teacher_Programs Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Teacher_Programs (
                teacher_id INTEGER,
                program_id INTEGER,
                FOREIGN KEY(teacher_id) REFERENCES Teachers(id),
                FOREIGN KEY(program_id) REFERENCES Programs(id),
                PRIMARY KEY(teacher_id, program_id)
             )''')

# Create Teacher_Subjects Table
cursor.execute('''CREATE TABLE IF NOT EXISTS Teacher_Subjects (
                teacher_id INTEGER,
                subject_id INTEGER,
                FOREIGN KEY(teacher_id) REFERENCES Teachers(id),
                FOREIGN KEY(subject_id) REFERENCES Subjects(id),
                PRIMARY KEY(teacher_id, subject_id)
             )''')

"""


# Create Attendance Table
"""
cursor.execute('''CREATE TABLE IF NOT EXISTS Attendance (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                st_id INTEGER,
                pid INTEGER,
                sub_id INTEGER,
                date DATE,
                time TIME,
                status BOOLEAN,
                FOREIGN KEY(pid) REFERENCES Programs(id),
                FOREIGN KEY(st_id) REFERENCES Students(id),
                FOREIGN KEY(sub_id) REFERENCES Subjects(id)
             )''')
 
"""
# cursor.execute("""DROP TABLE Program_Subjects""")
# with open ('Shahzad.jpg','rb') as f:
   #  picture = f.read()
# cursor.execute("""SELECT * FROM Students""")
# cursor.execute(f"""INSERT INTO Students(id,pid,name,roll_no,pic,status)VALUES(1,1,'Shahzad Yousaf',19,?,TRUE)  """,(picture,))
# cursor.execute("""DELETE FROM student_check  """)
# Commit changes and close connection
conn.commit()
conn.close()

print('databse connected')
