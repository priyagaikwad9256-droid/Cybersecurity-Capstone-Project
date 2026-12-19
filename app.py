
from flask import Flask, render_template, jsonify

app = Flask(__name__)

vulnerabilities = [
    {
        "id": 1,
        "name": "SQL Injection",
        "severity": "High",
        "status": "Open",
        "description": "Improper database input validation"
    },
    {
        "id": 2,
        "name": "Cross-Site Scripting (XSS)",
        "severity": "Medium",
        "status": "Open",
        "description": "Untrusted input is not safely handled"
    },
    {
        "id": 3,
        "name": "Missing Security Headers",
        "severity": "Low",
        "status": "Fixed",
        "description": "Recommended HTTP security headers missing"
    }
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/vulnerabilities")
def get_vulnerabilities():
    return jsonify(vulnerabilities)

if __name__ == "__main__":
    app.run(debug=True)
