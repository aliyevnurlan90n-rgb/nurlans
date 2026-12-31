#!/bin/bash
# Prepares a fresh machine for the tools in this folder. Usage: bash setup.sh <folder for the python tools>
set -e
D=${1:?give a folder}; [ -d "$D" ] || python3 -m venv "$D"
"$D/bin/pip" install -q numpy opencv-python-headless vtracer
"$D/bin/python" -c "import cv2,vtracer,numpy;print('ready')"
