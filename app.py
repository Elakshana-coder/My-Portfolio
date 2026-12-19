
import os
from flask import Flask, render_template

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static")
)

@app.route("/")
def home():
    return render_template("index.html")

if __name__ == "__main__":
    print("App location:", BASE_DIR)
    print("Template location:", app.template_folder)
    print("Index exists:", os.path.isfile(
        os.path.join(app.template_folder, "index.html")
    ))

    app.run(debug=True)




