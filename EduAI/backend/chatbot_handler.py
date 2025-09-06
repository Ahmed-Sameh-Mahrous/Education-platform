def chatbot_reply(message: str) -> str:
    """
    هنا ممكن نضيف ذكاء اصطناعي (OpenAI / Groq) أو ردود بسيطة
    حاليا هنجربه بردود ثابتة
    """

    message = message.strip().lower()

    if "ازاي اذاكر" in message:
        return "ابدأ بمشاهدة الفيديوهات وحل الأسئلة بعد كل درس 📘"
    elif "امتحان" in message:
        return "تقدر تدخل صفحة الامتحانات من لوحة التحكم 📝"
    elif "تقرير" in message:
        return "تقدر تشوف تقريرك في صفحة التقرير 📊"
    else:
        return "لسه تحت التطوير 🙂، حاول سؤال تاني."
