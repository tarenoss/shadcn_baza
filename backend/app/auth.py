from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User

# Настройки JWT
SECRET_KEY = "your-secret-key-change-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Контекст для хеширования паролей
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# OAuth2 схема
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")

# Хардкод для admin/admin (для простоты)
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin"  # В продакшене должен быть хеширован

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Проверка пароля"""
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    """Хеширование пароля"""
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Создание JWT токена"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def authenticate_user(username: str, password: str, db: Session):
    """Аутентификация пользователя"""
    # Проверка admin/admin
    if username == ADMIN_USERNAME and password == ADMIN_PASSWORD:
        # Создаем или получаем admin пользователя
        admin_user = db.query(User).filter(User.username == ADMIN_USERNAME).first()
        if not admin_user:
            # Создаем admin пользователя с простым хешем для совместимости
            try:
                hashed = get_password_hash(ADMIN_PASSWORD)
            except Exception:
                # Если bcrypt не работает, используем простой хеш
                import hashlib
                hashed = hashlib.sha256(ADMIN_PASSWORD.encode()).hexdigest()
            admin_user = User(
                username=ADMIN_USERNAME,
                email="admin@example.com",
                hashed_password=hashed,
                is_active=1
            )
            db.add(admin_user)
            db.commit()
            db.refresh(admin_user)
        return admin_user
    
    # Проверка других пользователей из БД
    user = db.query(User).filter(User.username == username).first()
    if not user:
        return False
    
    # Проверка пароля (поддержка как bcrypt, так и простого хеша для admin)
    try:
        if not verify_password(password, user.hashed_password):
            # Если bcrypt не сработал, проверяем простой хеш
            import hashlib
            if user.hashed_password != hashlib.sha256(password.encode()).hexdigest():
                return False
    except Exception:
        # Если verify_password упал, проверяем простой хеш
        import hashlib
        if user.hashed_password != hashlib.sha256(password.encode()).hexdigest():
            return False
    
    if user.is_active == 0:
        return False
    return user

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    """Получение текущего пользователя из токена"""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = db.query(User).filter(User.username == username).first()
    if user is None:
        raise credentials_exception
    if user.is_active == 0:
        raise credentials_exception
    return user

