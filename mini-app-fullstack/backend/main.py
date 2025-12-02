from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List, Optional

app = FastAPI(title="Mini User API")

# --- Configuración CORS ---
# Permitimos que el Frontend (React) se comunique con este Backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Modelos de Datos (Pydantic) ---
class UserSchema(BaseModel):
    name: str
    email: EmailStr  # Valida formato de email automáticamente

# --- "Base de Datos" en Memoria ---
users_db: List[UserSchema] = []

# --- Endpoints ---

@app.post("/add-user", status_code=status.HTTP_201_CREATED)
def create_user(user: UserSchema):
    """
    Recibe un usuario, valida formato y duplicados.
    Pydantic ya valida que 'name' y 'email' no sean vacíos y el formato del email.
    """
    # 1. Verificar duplicados
    for existing_user in users_db:
        if existing_user.email == user.email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="El email ya está registrado."
            )
    
    # 2. Guardar usuario
    users_db.append(user)
    return {"message": "Usuario creado exitosamente", "user": user}

@app.get("/users", response_model=List[UserSchema])
def get_all_users():
    """Devuelve la lista completa de usuarios."""
    return users_db

@app.get("/user/{email}", response_model=UserSchema)
def get_user_by_email(email: str):
    """Filtra y busca un usuario específico por su email."""
    # Buscamos el usuario en la lista
    # next() devuelve el primer elemento que cumpla la condición o None
    found_user = next((u for u in users_db if u.email == email), None)
    
    if not found_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Usuario con email {email} no encontrado."
        )
            
    return found_user