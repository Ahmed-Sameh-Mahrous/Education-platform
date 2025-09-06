from db_handler import get_connection

def get_videos_for_student(student_id):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT lessons_subjects FROM students WHERE id = %s", (student_id,))
    row = cursor.fetchone()
    lessons_subjects = row["lessons_subjects"] if row else ""

    # لو الطالب مش بياخد درس → يعرض فيديوهات لكل المواد
    if not lessons_subjects:
        cursor.execute("SELECT v.id, v.title, v.url, s.name as subject FROM videos v JOIN subjects s ON v.subject_id = s.id")
    else:
        # يعرض الفيديوهات فقط للمواد اللي مش في الدروس
        cursor.execute("""
            SELECT v.id, v.title, v.url, s.name as subject 
            FROM videos v 
            JOIN subjects s ON v.subject_id = s.id
            WHERE s.name NOT IN (%s)
        """, (lessons_subjects,))

    videos = cursor.fetchall()
    cursor.close()
    conn.close()
    return {"videos": videos}
