# Tiny RLE

Shortest Node 22 run-length encoder for make.fun: reads `/input/<id>.in`, writes run-length encodings to `/output/<id>.out`. One regex pass drops the count line and encodes each maximal run as `<count><char>`.

Run: `node main.ts`
