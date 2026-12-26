from schemas import UserRegister, UserLogin
from fastapi import FastAPI, HTTPException
from security import hash_password, verify
from database import get_connection, get_user_by_email
import sqlite3
from fastapi.middleware.cors import CORSMiddleware

#Create a FastAPI app
app = FastAPI()


        
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://musical-goldfish-6vx96xg9vw4p34454-5500.app.github.dev/"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


    



#Landing page endpoint with a welcome message

@app.get("/")
def home():
    return{"message":"Welcome to our Authentication Page"}

#Register endpoint

@app.post("/register", status_code=201) #if the register is successfull, return the status code: 201 
def register(register: UserRegister):
    stored_hash = hash_password(register.password) #Here we hash the password
    connection = get_connection()
    cursor = connection.cursor()
    try:

        #Here if the register is successfull we upload all the information to the database and commit it

        cursor.execute("""
            INSERT INTO users(username, email, password) VALUES(?,?,?)
        """, (register.username, register.email, stored_hash))
        connection.commit()
        return{"message": "User Registered Successfully"}

    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=409, #return status code 409 for a conflict in either username or email because when you register you cannot use the same email or username
            detail="Username or email  already exists"
        )
    finally:
        connection.close() #We close the connection to the database no matter if the register is successfull or not

#Here we have the "/login" endpoint

@app.post("/login")
def login(login: UserLogin):
    user = get_user_by_email(login.email) #To check if the user exists we go into the database and check if any email on the database corresponds to the email the user gave us

    if user is None or not verify(login.password, user["password"]): #This is if the user dosen't exist or the password or email ir wrong
        raise HTTPException(
            status_code= 401,
            detail="Email or Password is invalid"
        )

    return{"Message":"Login was successfull"}
            

        
        


    
    

    

        


    

    