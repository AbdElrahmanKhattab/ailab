@echo off
title AI Lab Python Prep Server
echo Starting interactive AI Lab Python Prep website...
start "" http://localhost:8080
python -m http.server 8080
