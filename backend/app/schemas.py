from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# Схемы для пользователей
class UserBase(BaseModel):
    username: str
    email: EmailStr
    is_active: bool = True

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None
    is_active: Optional[bool] = None

class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Схемы для вишлистов
class WishlistBase(BaseModel):
    title: str
    description: Optional[str] = None
    user_id: int

class WishlistCreate(WishlistBase):
    pass

class WishlistUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    user_id: Optional[int] = None

class WishlistResponse(WishlistBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Схемы для элементов вишлиста
class WishlistItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    url: Optional[str] = None
    price: Optional[float] = None

class WishlistItemCreate(WishlistItemBase):
    wishlist_id: int

class WishlistItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    url: Optional[str] = None
    price: Optional[float] = None

class WishlistItemResponse(WishlistItemBase):
    id: int
    wishlist_id: int
    created_at: datetime

    class Config:
        from_attributes = True

