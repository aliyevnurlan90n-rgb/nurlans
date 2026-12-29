cd "$(dirname "$0")"; npx esbuild src/main.js --bundle --minify --format=iife --outfile=out/app.js --log-level=error
f(){ base64 -w0 node_modules/@fontsource/montserrat/files/montserrat-latin-$1-normal.woff2; }
echo "<!doctype html><meta charset=utf-8><style>@font-face{font-family:Montserrat;font-weight:800;src:url(data:font/woff2;base64,$(f 800))}@font-face{font-family:Montserrat;font-weight:900;src:url(data:font/woff2;base64,$(f 900))}body{margin:0}</style><body><script src=app.js></script>" > out/index.html
