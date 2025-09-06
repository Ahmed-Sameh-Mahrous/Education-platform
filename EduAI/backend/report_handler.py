from db_handler import get_connection

def generate_report(student_id):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT e.title as exam_title, r.score, r.taken_at
        FROM results r
        JOIN exams e ON r.exam_id = e.id
        WHERE r.student_id = %s
    """, (student_id,))
    results = cursor.fetchall()

    cursor.close()
    conn.close()

    return {"student_id": student_id, "results": results}
