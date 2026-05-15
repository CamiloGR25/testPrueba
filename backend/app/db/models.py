from datetime import datetime
from sqlalchemy import Column, DateTime, Float, Integer, String, Text
from app.db.database import Base


class FavoriteMovie(Base):
    __tablename__ = "favorite_movies"

    id = Column(Integer, primary_key=True, index=True)
    external_movie_id = Column(String, unique=True, index=True, nullable=False)
    title = Column(String, nullable=False)
    original_title = Column(String, nullable=True)
    overview = Column(Text, nullable=True)
    release_year = Column(Integer, nullable=True)
    release_date = Column(String, nullable=True)
    original_language = Column(String, nullable=True)
    rating = Column(Float, nullable=True)
    poster_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)