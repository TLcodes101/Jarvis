
#From "pwdlib" import "PasswordHash" so we can hash the password

from pwdlib import PasswordHash

hasher = PasswordHash.recommended() #The variable "hasher" is used to use the function from "PasswordHash" 

def hash_password(password: str):
    return hasher.hash(password)

def verify(password: str, stored_hash:str): #Here we compare the newly hashed password to the stored password hash to verify if the password is correct
    return hasher.verify(password,stored_hash)
