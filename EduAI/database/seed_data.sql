USE eduai;

-- مواد دراسية
INSERT INTO subjects (name) VALUES
('الرياضيات'),
('اللغة العربية'),
('العلوم'),
('الدراسات');

-- فيديوهات تجريبية
INSERT INTO videos (subject_id, title, url) VALUES
(1, 'مقدمة في الجبر', 'https://www.youtube.com/watch?v=H7XKqjGtfY0'),
(2, 'النحو الأساسي', 'https://www.youtube.com/watch?v=wR-x1vb4D-U'),
(3, 'مقدمة في الطاقة', 'https://www.youtube.com/watch?v=Q1vG6wWl9n8'),
(4, 'الجغرافيا المصرية', 'https://www.youtube.com/watch?v=F0k1EyH5EMk');

-- امتحانات
INSERT INTO exams (subject_id, title) VALUES
(1, 'امتحان الجبر'),
(2, 'امتحان النحو'),
(3, 'امتحان الطاقة'),
(4, 'امتحان الجغرافيا');

-- أسئلة تجريبية
INSERT INTO questions (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option) VALUES
(1, 'ما ناتج 2 + 2؟', '3', '4', '5', '6', 'B'),
(2, 'اختر الفعل المضارع: "كتب، يكتب، كاتب، مكتوب"', 'كتب', 'يكتب', 'كاتب', 'مكتوب', 'B'),
(3, 'ما هي وحدة قياس الطاقة؟', 'جول', 'وات', 'فولت', 'أوم', 'A'),
(4, 'ما عاصمة مصر؟', 'الإسكندرية', 'القاهرة', 'الجيزة', 'أسوان', 'B');
