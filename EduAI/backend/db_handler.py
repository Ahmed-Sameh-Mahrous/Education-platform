import mysql.connector

def get_connection():
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="",   # لو عندك باسورد للـ MySQL اكتبه هنا
        database="eduai"
    )
    return conn
