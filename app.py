from flask import Flask, render_template, request, jsonify, send_file
from googletrans import Translator
from gtts import gTTS
import os
import uuid

app = Flask(__name__)
translator = Translator()

AUDIO_FOLDER = "audio"
os.makedirs(AUDIO_FOLDER, exist_ok=True)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/translate", methods=["POST"])
def translate_text():
    data = request.get_json()

    text = data["text"]
    src = data["src"]
    dest = data["dest"]

    result = translator.translate(text, src=src, dest=dest)

    return jsonify({
        "translated_text": result.text,
        "pronunciation": result.pronunciation or ""
    })

# 🔊 NEW gTTS SPEAK API
@app.route("/speak", methods=["POST"])
def speak():
    data = request.get_json()
    text = data["text"]
    lang = data["lang"]

    filename = f"{uuid.uuid4()}.mp3"
    filepath = os.path.join(AUDIO_FOLDER, filename)

    tts = gTTS(text=text, lang=lang)
    tts.save(filepath)

    return jsonify({
        "audio_url": f"/audio/{filename}"
    })

@app.route("/audio/<filename>")
def get_audio(filename):
    return send_file(os.path.join(AUDIO_FOLDER, filename), mimetype="audio/mpeg")

@app.route("/history")
def history_page():
    return render_template("history.html")

if __name__ == "__main__":
    app.run(debug=True)
