from db_handler import get_connection

def get_exam_questions(subject_id):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT id, title FROM exams WHERE subject_id = %s LIMIT 1", (subject_id,))
    exam = cursor.fetchone()
    if not exam:
        return {"exam": None, "questions": []}

    cursor.execute("SELECT id, question_text, option_a, option_b, option_c, option_d FROM questions WHERE exam_id = %s", (exam["id"],))
    questions = cursor.fetchall()

    cursor.close()
    conn.close()
    return {"exam": exam, "questions": questions}


def submit_exam(student_id, exam_id, answers):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT id, correct_option FROM questions WHERE exam_id = %s", (exam_id,))
    rows = cursor.fetchall()

    score = 0
    for row in rows:
        qid = str(row["id"])
        if qid in answers and answers[qid] == row["correct_option"]:
            score += 1

    # حفظ النتيجة
    cursor2 = conn.cursor()
    cursor2.execute("INSERT INTO results (student_id, exam_id, score) VALUES (%s, %s, %s)", (student_id, exam_id, score))
    conn.commit()

    cursor.close()
    cursor2.close()
    conn.close()
    return score
