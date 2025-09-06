from flask import Flask, send_from_directory

# المسار الكامل لمجلد الواجهة
FRONTEND_DIR = r"C:\Users\Techno\Desktop\EduAI\frontend"

app = Flask(__name__, static_folder=FRONTEND_DIR, static_url_path="")

@app.route("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")

# أي ملف تاني (CSS, JS, HTML pages...)
@app.route("/<path:path>")
def static_files(path):
    return send_from_directory(FRONTEND_DIR, path)

if __name__ == "__main__":
    app.run(debug=True)
