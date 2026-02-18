import sqlite3
from PIL import Image

# conn = sqlite3.connect('Students_Data.db')
# cursor = conn.cursor()
# print("Database Connected")

def retrieve_all_data():
    # Connect to the database
    conn = sqlite3.connect('main_database.db')
    cursor = conn.cursor()
    print("Database Connected")

    # Execute the SQL query to fetch all student data
    cursor.execute("""SELECT * FROM Students""")
    data = cursor.fetchall()

    # Close the cursor and connection
    cursor.close()
    conn.close()

    # Return the fetched data
    return data
def add_students(id,pid,name,roll_no,pic,status):
    conn = sqlite3.connect('main_database.db')
    cursor = conn.cursor()
    print("Database Connected")

    with open (pic, 'rb') as f:
        pic = f.read()
    cursor.execute(f"""INSERT INTO Students(id,pid,name,roll_no,pic,status)VALUES(?,?,?,?,?,?)""",(id,pid,name,roll_no,pic,status))
    conn.commit()
    cursor.close()
    conn.close()

def remove_student(id):
    conn = sqlite3.connect('main_database.db')
    cursor = conn.cursor()
    print('Database Connected')

    cursor.execute("""DELETE FROM Students WHERE id=?""",(id,))
    conn.commit()
    cursor.close()
    conn.close()

# conn.commit()
# cursor.close()
# conn.close()



# if __name__ == "__main__":
    # retreive_all_data()
    # add_students('2','2', 'Awais Saleem', '15','Awais.jpg','True')
    # remove_student('BSSE-E2-20-06') 