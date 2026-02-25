import numpy as np
import face_recognition
import cv2
import io
import sqlite3
from datetime import datetime
import os

# Connect to SQLite database
# conn = sqlite3.connect('main_database.db')
# c = conn.cursor()

# Function to find face encodings for known images
def find_Encodings(images):
    encodeList = []
    for img in images:
        img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        encode = face_recognition.face_encodings(img)[0]
        encodeList.append(encode)
    return encodeList

# Function to mark attendance in the database
def mark_Attendance(pid,name,sub_id ,roll_no, status):
    db_path = os.path.join(os.path.dirname(__file__), 'main_database.db')
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    try:
        # c.execute("""SELECT S""")
        now = datetime.now()
        attendance_date = now.strftime('%Y-%m-%d')
        attendance_time = now.strftime('%H:%M:%S')
        # print("Attendance Date:", attendance_date)
        # print("Attendace time: ",attendance_time)
        # print("Name:", name)
        # print("Enrollment Number:", roll_no)
        # # print(pid)
        c.execute("""SELECT id
                     FROM Students 
                     WHERE  name = ? AND roll_no = ?""",
                  ( name, roll_no))
        student_id_row = c.fetchone()
        # print("provided program id:", pid)
        # print("Provided Name:", name)
        # print("Provided Enrollment Number:", roll_no)
        # c.execute("""SELECT program_name FROM Programs""")
        if student_id_row:
            student_id = student_id_row[0]
            
            # print("Student ID:", student_id)

            c.execute("""SELECT * FROM Attendance WHERE st_id =? AND sub_id=?  AND date= ? """,(student_id, sub_id, attendance_date))
            existng_attendance = c.fetchone()

            if existng_attendance:
                print("Attendance already marked for", name, " and for subject:",sub_id,   "on" , attendance_date )


            else:
                c.execute("""INSERT INTO Attendance (st_id,pid, sub_id ,date, time, status)
                          VALUES (?, ?, ?, ?, ?, ?)""",
                      (student_id,pid, sub_id ,attendance_date,attendance_time, status))
                conn.commit()
                print("Attendance marked successfully for:", name)
        else:
            print("No student found with the given name and enrollment number.")
    except sqlite3.Error as e:
        print("Error marking attendance:", e)

    c.close()
    conn.commit()
    conn.close()

def face_attendance(sub_id):
    # Load student data from database
    conn = sqlite3.connect('main_database.db')
    c = conn.cursor()
    images = []
    classNames = []
    Roll_No = []
    pro_id = []
    Status =[]

    with conn:
        c.execute("SELECT * FROM Students")
        data = c.fetchall()

    for student in data:
        curImg_encode = io.BytesIO(student[4])
        curImg = cv2.imdecode(np.frombuffer(curImg_encode.read(), np.uint8), cv2.IMREAD_COLOR)
        images.append(curImg)
        classNames.append(student[2])
        Roll_No.append(student[3])
        pro_id.append(student[1])
        Status.append(student[5])

    encodeListKnown = find_Encodings(images)
    print('Encoding Complete')

    # Capture video from webcam
    cap = cv2.VideoCapture(0)

    while True:


        name = "Unknown"
        success, img = cap.read()
        imgSmall = cv2.resize(img, (0, 0), None, 0.25, 0.25)
        imgSmall = cv2.cvtColor(imgSmall, cv2.COLOR_BGR2RGB)

        faceCurframe = face_recognition.face_locations(imgSmall)
        encodeCurframe = face_recognition.face_encodings(imgSmall, faceCurframe)

        for encodeFace, faceloc in zip(encodeCurframe, faceCurframe):
            matches = face_recognition.compare_faces(encodeListKnown, encodeFace, 0.50)
            faceDis = face_recognition.face_distance(encodeListKnown, encodeFace)
            matchIndex = np.argmin(faceDis)

            if matches[matchIndex]:
                # pid = id[matchIndex]
                name = classNames[matchIndex]
                roll_no = Roll_No[matchIndex]
                pid = pro_id[matchIndex]
                status = Status[matchIndex]
                y, w, h, x = faceloc
                x, y, w, h = x*4, y*4, w*4, h*4
                cv2.rectangle(img, (x, y), (w, h), (0, 255, 0), 2)
                cv2.rectangle(img, (x, h-35), (w, h), (0, 255, 0), cv2.FILLED)
                cv2.putText(img, name, (x+6, h-6), cv2.FONT_HERSHEY_COMPLEX, 0.7, (255, 255, 255), 2)
                mark_Attendance(pid,name,sub_id ,roll_no, status)
            else:
                y, w, h, x = faceloc
                x, y, w, h = x*4, y*4, w*4, h*4
                cv2.rectangle(img, (x, y), (w, h), (0, 255, 0), 2)
                cv2.rectangle(img, (x, h-35), (w, h), (0, 255, 0), cv2.FILLED)
                cv2.putText(img, name, (x+6, h-6), cv2.FONT_HERSHEY_COMPLEX, 1, (255, 255, 255), 2)

        cv2.imshow('webcam', img)
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    
    # Release resources
    cap.release()
    cv2.destroyAllWindows()
    c.close()
    conn.commit()
    conn.close()
if __name__ == "__main__":
    face_attendance()