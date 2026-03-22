from cryptography.fernet import Fernet

from app.config import settings


def get_fernet() -> Fernet:
    if not settings.encryption_master_key:
        raise RuntimeError("ENCRYPTION_MASTER_KEY is not set")
    return Fernet(settings.encryption_master_key.encode())


def encrypt_token(token: str) -> str:
    return get_fernet().encrypt(token.encode()).decode()


def decrypt_token(encrypted_token: str) -> str:
    return get_fernet().decrypt(encrypted_token.encode()).decode()
