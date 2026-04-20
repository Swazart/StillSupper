import os, http.server, socketserver
os.chdir("/Users/swazey/Downloads/StillSupper_WireframesFINAL")
handler = http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("", 8765), handler) as httpd:
    httpd.serve_forever()
