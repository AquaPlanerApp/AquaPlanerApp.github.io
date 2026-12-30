FROM python:3.13-slim-bookworm

RUN useradd --create-home app
WORKDIR /home/app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY --chown=app:app . ./
RUN python -m compileall -q src
USER app
CMD ["python", "-m", "src"]
