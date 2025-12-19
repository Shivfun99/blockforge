from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "Postal ZK Tracking"
    app_env: str = "development"
    blockchain_rpc: str = "http://127.0.0.1:8545"
    contract_address: str = ""

    class Config:
        env_file = ".env"

settings = Settings()
