from chatbot_handler import chatbot_reply

def register_routes(app):
    # ... باقي الكود اللي كتبناه قبل كده ...

    # API للبوت
    @app.route("/api/chat", methods=["POST"])
    def chat_with_bot():
        data = request.json
        message = data.get("message", "")
        reply = chatbot_reply(message)
        return jsonify({"reply": reply})
