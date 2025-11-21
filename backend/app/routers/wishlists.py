from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Wishlist
from app.schemas import WishlistCreate, WishlistUpdate, WishlistResponse
from app.auth import get_current_user
from app.models import User as UserModel

router = APIRouter(prefix="/wishlists", tags=["wishlists"])

@router.get("/", response_model=List[WishlistResponse])
async def get_wishlists(
    user_id: Optional[int] = Query(None, description="Фильтр по ID пользователя"),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
):
    """Получение списка вишлистов"""
    query = db.query(Wishlist)
    if user_id is not None:
        query = query.filter(Wishlist.user_id == user_id)
    wishlists = query.offset(skip).limit(limit).all()
    return wishlists

@router.get("/{wishlist_id}", response_model=WishlistResponse)
async def get_wishlist(
    wishlist_id: int,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
):
    """Получение вишлиста по ID"""
    wishlist = db.query(Wishlist).filter(Wishlist.id == wishlist_id).first()
    if wishlist is None:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    return wishlist

@router.post("/", response_model=WishlistResponse, status_code=status.HTTP_201_CREATED)
async def create_wishlist(
    wishlist: WishlistCreate,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
):
    """Создание нового вишлиста"""
    # Проверка существования пользователя
    from app.models import User
    user = db.query(User).filter(User.id == wishlist.user_id).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    
    db_wishlist = Wishlist(
        title=wishlist.title,
        description=wishlist.description,
        user_id=wishlist.user_id
    )
    db.add(db_wishlist)
    db.commit()
    db.refresh(db_wishlist)
    return db_wishlist

@router.put("/{wishlist_id}", response_model=WishlistResponse)
async def update_wishlist(
    wishlist_id: int,
    wishlist_update: WishlistUpdate,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
):
    """Обновление вишлиста"""
    db_wishlist = db.query(Wishlist).filter(Wishlist.id == wishlist_id).first()
    if db_wishlist is None:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    # Обновление полей
    if wishlist_update.title is not None:
        db_wishlist.title = wishlist_update.title
    if wishlist_update.description is not None:
        db_wishlist.description = wishlist_update.description
    if wishlist_update.user_id is not None:
        # Проверка существования пользователя
        from app.models import User
        user = db.query(User).filter(User.id == wishlist_update.user_id).first()
        if user is None:
            raise HTTPException(status_code=404, detail="User not found")
        db_wishlist.user_id = wishlist_update.user_id
    
    db.commit()
    db.refresh(db_wishlist)
    return db_wishlist

@router.delete("/{wishlist_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_wishlist(
    wishlist_id: int,
    db: Session = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
):
    """Удаление вишлиста"""
    db_wishlist = db.query(Wishlist).filter(Wishlist.id == wishlist_id).first()
    if db_wishlist is None:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    db.delete(db_wishlist)
    db.commit()
    return None

