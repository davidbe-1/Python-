from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services.motor_ia import calcular_riesgo_ia

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

db_pacientes = []

class Paciente(BaseModel):
    nombre: str
    edad: int
    peso: float
    altura: float
    presion: int
    url_foto: str 

@app.post("/evaluar")
async def evaluar(p: Paciente):
    imc = round(p.peso / (p.altura ** 2), 2)
    riesgo = calcular_riesgo_ia(p.edad, imc, p.presion)
    

    nuevo = {
        "nombre": p.nombre, 
        "edad": p.edad, 
        "imc": imc, 
        "presion": p.presion, 
        "riesgo": riesgo,
        "url_foto": p.url_foto 
    }
    
    db_pacientes.append(nuevo)
    return nuevo

@app.get("/pacientes")
async def listar(): 
    return db_pacientes