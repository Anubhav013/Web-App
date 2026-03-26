from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

class user(BaseModel):
    name: str
    age: int
    email: str

app = FastAPI()

# origins = [
#     "http://localhost:3000",
#     "http://127.0.0.1:3000",
#     "https://yourfrontend.com",
# ]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # allow all origins
    allow_credentials=True,
    allow_methods=["*"],      # allow all HTTP methods
    allow_headers=["*"],      # allow all headers
)

@app.get("/")
def read_root():
    return {"message": "Hello FastAPI"}

@app.post("/users")
def create_user(user: user):
    return user

@app.get("/users")
def get_user():
    return ("Ayush Rauniyar")

