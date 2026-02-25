import os
from dotenv import load_dotenv
from flask import Flask, session
from flask_session import Session

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'E1S72'
    SESSION_TYPE = 'filesystem'
    SESSION_PERMANENT = False  
    SESSION_USE_SIGNER = True 
    SESSION_COCKIE_SAMESITE = 'None'
    SESSION_COOKIE_SECURE = False
class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = True

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}

