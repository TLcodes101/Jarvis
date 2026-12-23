
#Import SQLite as our database engine

import sqlite3

#"get_connection" function is used in "main.py" file to connect the database

def get_connection():
    connection = sqlite3.connect("users.db")
    connection.row_factory = sqlite3.Row #This line tells SQLite to return the results as dictionary isntead of tuples
    return connection

#"initialize_database" function is used to create the databse

def initialize_database():
    connection = get_connection()
    connection.execute("""
        CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()

#"get_user_by_email" function works by getting the email input the user gave in login to find the user in database that has identical email to confirm login or deny login

def get_user_by_email(email):
    connection = get_connection()
    user = connection.execute(
        "SELECT * FROM users WHERE email = ?",
        (email,)
    ).fetchone()

    connection.close()

    return user

initialize_database()

