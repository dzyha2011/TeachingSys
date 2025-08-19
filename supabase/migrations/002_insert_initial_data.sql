-- 插入示例课程数据
INSERT INTO public.courses (id, title, description, category, difficulty_level, estimated_hours, is_published) VALUES
('550e8400-e29b-41d4-a716-446655440001', '人工智能绪论', '介绍人工智能的基本概念、发展历史和应用领域', 'introduction', 'beginner', 8, true),
('550e8400-e29b-41d4-a716-446655440002', '逻辑与推理', '学习命题逻辑、谓词逻辑和推理方法', 'logic', 'intermediate', 12, true),
('550e8400-e29b-41d4-a716-446655440003', '搜索与求解', '掌握各种搜索算法和问题求解策略', 'search', 'intermediate', 16, true),
('550e8400-e29b-41d4-a716-446655440004', '监督学习', '学习分类和回归等监督学习算法', 'machine_learning', 'advanced', 20, true),
('550e8400-e29b-41d4-a716-446655440005', '无监督学习', '掌握聚类、降维等无监督学习方法', 'machine_learning', 'advanced', 18, true),
('550e8400-e29b-41d4-a716-446655440006', '深度学习', '深入学习神经网络和深度学习技术', 'deep_learning', 'advanced', 24, true);

-- 插入课程内容数据
INSERT INTO public.course_contents (course_id, title, content_type, content, order_index, is_published) VALUES
-- 人工智能绪论内容
('550e8400-e29b-41d4-a716-446655440001', '什么是人工智能', 'theory', '人工智能（Artificial Intelligence，AI）是计算机科学的一个分支，它企图了解智能的实质，并生产出一种新的能以人类智能相似的方式做出反应的智能机器。', 1, true),
('550e8400-e29b-41d4-a716-446655440001', 'AI发展历史', 'theory', '人工智能的发展可以分为几个重要阶段：1956年达特茅斯会议标志着AI的诞生，随后经历了多次繁荣与低谷期。', 2, true),
('550e8400-e29b-41d4-a716-446655440001', '简单AI程序示例', 'code_example', 'def simple_chatbot(user_input):\n    responses = {\n        "你好": "你好！我是AI助手",\n        "再见": "再见！祝你愉快",\n        "帮助": "我可以回答简单的问题"\n    }\n    return responses.get(user_input, "抱歉，我不理解你的问题")\n\n# 测试\nprint(simple_chatbot("你好"))', 3, true),
('550e8400-e29b-41d4-a716-446655440001', 'AI应用领域扩展阅读', 'extension', '推荐阅读：《人工智能：一种现代方法》第一章，了解AI在各个领域的应用案例。', 4, true),

-- 逻辑与推理内容
('550e8400-e29b-41d4-a716-446655440002', '命题逻辑基础', 'theory', '命题逻辑是研究命题之间逻辑关系的数学系统。命题是可以判断真假的陈述句。', 1, true),
('550e8400-e29b-41d4-a716-446655440002', '逻辑运算符', 'algorithm', '主要的逻辑运算符包括：否定(¬)、合取(∧)、析取(∨)、蕴含(→)、双条件(↔)', 2, true),
('550e8400-e29b-41d4-a716-446655440002', '真值表计算', 'code_example', 'def truth_table(p, q):\n    """计算两个命题的真值表"""\n    print("P\tQ\tP∧Q\tP∨Q\tP→Q")\n    for p_val in [True, False]:\n        for q_val in [True, False]:\n            and_result = p_val and q_val\n            or_result = p_val or q_val\n            implies = not p_val or q_val\n            print(f"{p_val}\t{q_val}\t{and_result}\t{or_result}\t{implies}")\n\ntruth_table(True, False)', 3, true),

-- 搜索与求解内容
('550e8400-e29b-41d4-a716-446655440003', '搜索问题的定义', 'theory', '搜索问题由初始状态、目标状态、状态空间和操作集合组成。搜索算法的目标是找到从初始状态到目标状态的路径。', 1, true),
('550e8400-e29b-41d4-a716-446655440003', '广度优先搜索算法', 'algorithm', 'BFS使用队列数据结构，逐层搜索，保证找到最短路径（在无权图中）。时间复杂度O(b^d)，空间复杂度O(b^d)。', 2, true),
('550e8400-e29b-41d4-a716-446655440003', 'BFS算法实现', 'code_example', 'from collections import deque\n\ndef bfs(graph, start, goal):\n    """广度优先搜索算法"""\n    queue = deque([(start, [start])])\n    visited = set([start])\n    \n    while queue:\n        node, path = queue.popleft()\n        \n        if node == goal:\n            return path\n        \n        for neighbor in graph.get(node, []):\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append((neighbor, path + [neighbor]))\n    \n    return None\n\n# 示例图\ngraph = {\n    "A": ["B", "C"],\n    "B": ["D", "E"],\n    "C": ["F"],\n    "D": [],\n    "E": ["F"],\n    "F": []\n}\n\nresult = bfs(graph, "A", "F")\nprint(f"路径: {result}")', 3, true);

-- 插入示例公告
INSERT INTO public.announcements (title, content, priority, is_published, target_audience) VALUES
('欢迎使用AI教学平台', '欢迎大家使用人工智能教学平台！本平台提供丰富的AI课程内容、在线编程环境和智能考试系统。', 'high', true, 'all'),
('课程更新通知', '本周新增了深度学习课程的卷积神经网络章节，欢迎大家学习！', 'normal', true, 'students'),
('系统维护通知', '系统将于本周日凌晨2:00-4:00进行维护，期间可能无法访问，请合理安排学习时间。', 'high', true, 'all');

-- 插入示例作业
INSERT INTO public.assignments (course_id, title, description, requirements, due_date, max_score, is_published) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'AI概念理解作业', '请回答人工智能的基本概念和应用领域相关问题', '1. 简述人工智能的定义\n2. 列举三个AI应用实例\n3. 分析AI技术的优势和挑战', '2024-02-15 23:59:59', 100, true),
('550e8400-e29b-41d4-a716-446655440002', '逻辑推理练习', '完成命题逻辑和谓词逻辑相关题目', '1. 构造真值表\n2. 证明逻辑等价式\n3. 使用推理规则进行证明', '2024-02-20 23:59:59', 100, true),
('550e8400-e29b-41d4-a716-446655440003', '搜索算法实现', '实现并比较不同的搜索算法', '使用Python实现BFS、DFS和A*算法，并在给定图上测试性能', '2024-02-25 23:59:59', 100, true);

-- 插入示例考试
INSERT INTO public.exams (course_id, title, description, duration_minutes, total_score, start_time, end_time, is_published) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'AI绪论期中考试', '测试学生对人工智能基本概念的理解', 90, 100, '2024-03-01 09:00:00', '2024-03-01 18:00:00', true),
('550e8400-e29b-41d4-a716-446655440002', '逻辑推理测验', '考查命题逻辑和推理能力', 60, 80, '2024-03-05 14:00:00', '2024-03-05 18:00:00', true);

-- 插入示例考试题目
INSERT INTO public.exam_questions (exam_id, question_text, question_type, score, order_index) VALUES
-- AI绪论考试题目
((SELECT id FROM public.exams WHERE title = 'AI绪论期中考试'), '人工智能的英文缩写是什么？', 'single_choice', 5, 1),
((SELECT id FROM public.exams WHERE title = 'AI绪论期中考试'), '以下哪些属于人工智能的应用领域？', 'multiple_choice', 10, 2),
((SELECT id FROM public.exams WHERE title = 'AI绪论期中考试'), '机器学习是人工智能的一个分支。', 'true_false', 5, 3),
((SELECT id FROM public.exams WHERE title = 'AI绪论期中考试'), '请简述人工智能的定义和主要特征。', 'short_answer', 20, 4),

-- 逻辑推理考试题目
((SELECT id FROM public.exams WHERE title = '逻辑推理测验'), '命题逻辑中，P∧Q为真的条件是什么？', 'single_choice', 8, 1),
((SELECT id FROM public.exams WHERE title = '逻辑推理测验'), '以下哪些是逻辑运算符？', 'multiple_choice', 12, 2);

-- 插入题目选项
INSERT INTO public.question_options (question_id, option_text, is_correct, order_index) VALUES
-- AI绪论第一题选项
((SELECT id FROM public.exam_questions WHERE question_text = '人工智能的英文缩写是什么？'), 'AI', true, 1),
((SELECT id FROM public.exam_questions WHERE question_text = '人工智能的英文缩写是什么？'), 'IA', false, 2),
((SELECT id FROM public.exam_questions WHERE question_text = '人工智能的英文缩写是什么？'), 'AIT', false, 3),
((SELECT id FROM public.exam_questions WHERE question_text = '人工智能的英文缩写是什么？'), 'IAT', false, 4),

-- AI绪论第二题选项
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些属于人工智能的应用领域？'), '自然语言处理', true, 1),
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些属于人工智能的应用领域？'), '计算机视觉', true, 2),
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些属于人工智能的应用领域？'), '机器学习', true, 3),
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些属于人工智能的应用领域？'), '数据库管理', false, 4),

-- 逻辑推理第一题选项
((SELECT id FROM public.exam_questions WHERE question_text = '命题逻辑中，P∧Q为真的条件是什么？'), 'P和Q都为真', true, 1),
((SELECT id FROM public.exam_questions WHERE question_text = '命题逻辑中，P∧Q为真的条件是什么？'), 'P或Q为真', false, 2),
((SELECT id FROM public.exam_questions WHERE question_text = '命题逻辑中，P∧Q为真的条件是什么？'), 'P为真，Q为假', false, 3),
((SELECT id FROM public.exam_questions WHERE question_text = '命题逻辑中，P∧Q为真的条件是什么？'), 'P为假，Q为真', false, 4),

-- 逻辑推理第二题选项
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些是逻辑运算符？'), '否定(¬)', true, 1),
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些是逻辑运算符？'), '合取(∧)', true, 2),
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些是逻辑运算符？'), '析取(∨)', true, 3),
((SELECT id FROM public.exam_questions WHERE question_text = '以下哪些是逻辑运算符？'), '加法(+)', false, 4);

-- 授予权限给anon和authenticated角色
GRANT SELECT ON public.courses TO anon, authenticated;
GRANT SELECT ON public.course_contents TO anon, authenticated;
GRANT SELECT ON public.announcements TO anon, authenticated;
GRANT SELECT ON public.assignments TO anon, authenticated;
GRANT SELECT ON public.exams TO anon, authenticated;
GRANT SELECT ON public.exam_questions TO anon, authenticated;
GRANT SELECT ON public.question_options TO anon, authenticated;

GRANT ALL PRIVILEGES ON public.users TO authenticated;
GRANT ALL PRIVILEGES ON public.user_progress TO authenticated;
GRANT ALL PRIVILEGES ON public.assignment_submissions TO authenticated;
GRANT ALL PRIVILEGES ON public.exam_results TO authenticated;
GRANT ALL PRIVILEGES ON public.code_executions TO authenticated;