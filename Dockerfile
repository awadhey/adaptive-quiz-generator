FROM python:3.13-slim

# Print Python output immediately so errors appear in the logs
ENV PYTHONUNBUFFERED=1

# Create the user, and the app folder owned BY that user (done as root, before switching)
RUN useradd -m -u 1000 user
WORKDIR /home/user/app
RUN chown user:user /home/user/app

USER user
ENV HOME=/home/user PATH=/home/user/.local/bin:$PATH

# CPU-only PyTorch first (much smaller), then the rest
COPY --chown=user requirements.txt .
RUN pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu \
 && pip install --no-cache-dir -r requirements.txt

# Download the embedding model at build time, so startup doesn't have to
RUN python -c "from sentence_transformers import SentenceTransformer; SentenceTransformer('all-MiniLM-L6-v2')"

COPY --chown=user app ./app

EXPOSE 7860
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "7860"]