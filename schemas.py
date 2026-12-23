
#from pydantic, which is a validation library, import:
#BaseModel: for validation
#Field: for characters constraints and limitations
#EmailStr: for validation for the emails

from pydantic import BaseModel,Field, EmailStr

#The class "UserBase" is used as a base for "UserRegister" and "UserLogin"

class UserBase(BaseModel):
    email: EmailStr

#Schema used for the /register endpoint in "main.py"

class UserRegister(UserBase):
    username: str
    password: str = Field(min_length= 8, max_length= 50)

#Schema used for the /login endpoint in "main.py"

class UserLogin(UserBase):
    password: str = Field(min_length=8, max_length=50)