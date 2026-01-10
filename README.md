# 🌐 QuickTranslate – English & Indian Regional Language Translator

QuickTranslate is a web-based translation application that enables translation between **English and Indian regional languages** with support for **audio output, pronunciation aid, and translation history**.

The project focuses on making multilingual communication simple, accessible, and user-friendly.

---

## 🚀 Features

### 🔹 Text Translation

* Supports translation between:

  * English
  * Hindi
  * Tamil
  * Telugu
  * Malayalam
  * Kannada
  * Bengali
* Clean UI with source and destination language selection.

---

### 🔹 Audio Output (Text-to-Speech)

* Audio playback for translated text using **Google Text-to-Speech (gTTS)**.
* Generated audio files are stored on the server and played dynamically.
* Provides consistent audio support across all supported languages.

---

### 🔹 English Spelling (Pronunciation) for Hindi

* Displays English spelling (basic transliteration) for Hindi translations.
* Helps users pronounce Hindi text even if they cannot read the script.

**Example:**

```
नमस्ते → namaste
```

---

### 🔹 Translation History

* Stores recent translations including:

  * Source language
  * Destination language
  * Original text
  * Translated text
* Data is saved using **browser localStorage**.
* History is displayed on a dedicated page with a clean card-based UI.

---

### 🔹 Download History as Image

* Allows users to download translation history as a **PNG image**.
* Implemented using **html2canvas**.
* Prevents font-breaking issues commonly found in PDF exports for regional languages.

---

## 🛠️ Tech Stack

**Frontend:**

* HTML5, CSS3, JavaScript
* html2canvas

**Backend:**

* Python, Flask
* Google Text-to-Speech (gTTS)

**Storage:**

* Browser `localStorage` (history)
* Server directory (audio files)

---

## 📂 Project Structure

```
QuickTranslate/
│
├── static/
│   ├── style.css
│   ├── script.js
│   └── history.js
│
├── templates/
│   ├── index.html
│   └── history.html
│
├── audio/
│   └── generated audio files
│
├── app.py
├── README.md
└── requirements.txt
```

---

## 🌍 Applications

* Multilingual communication
* Language learning
* Accessibility for regional language users
* Travel and public service assistance

---

## ⭐ Future Enhancements

* Transliteration support for all Indian languages
* Sentence usage examples
* Cloud-based history storage
* Mobile-friendly or app version
