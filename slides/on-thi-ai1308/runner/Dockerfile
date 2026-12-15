# Môi trường chấm: giống container Ubuntu sạch của CAAITE grader,
# có sẵn git, curl và thư viện Python để chạy thử app FastAPI.
FROM python:3.12-slim
RUN apt-get update \
    && apt-get install -y --no-install-recommends git curl procps \
    && rm -rf /var/lib/apt/lists/*
RUN pip install --no-cache-dir fastapi "uvicorn[standard]" pydantic pydantic-settings \
    python-dotenv asyncpg "psycopg[binary]" httpx pytest pyyaml
RUN git config --system safe.directory '*'
WORKDIR /work/run
