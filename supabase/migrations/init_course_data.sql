-- 插入示例课程数据
INSERT INTO courses (id, title, description, category, difficulty_level, estimated_hours, is_published, created_by) VALUES
('550e8400-e29b-41d4-a716-446655440001', '机器学习基础', '介绍机器学习的基本概念、算法和应用', 'machine_learning', 'beginner', 20, true, '00000000-0000-0000-0000-000000000000'),
('550e8400-e29b-41d4-a716-446655440002', '深度学习入门', '深度神经网络的原理和实现', 'deep_learning', 'intermediate', 30, true, '00000000-0000-0000-0000-000000000000'),
('550e8400-e29b-41d4-a716-446655440003', '自然语言处理', 'NLP技术和文本分析方法', 'nlp', 'intermediate', 25, true, '00000000-0000-0000-0000-000000000000'),
('550e8400-e29b-41d4-a716-446655440004', '计算机视觉', '图像处理和计算机视觉算法', 'computer_vision', 'intermediate', 28, true, '00000000-0000-0000-0000-000000000000'),
('550e8400-e29b-41d4-a716-446655440005', '强化学习', '智能体学习和决策优化', 'reinforcement_learning', 'advanced', 35, true, '00000000-0000-0000-0000-000000000000'),
('550e8400-e29b-41d4-a716-446655440006', '知识图谱', '知识表示和图谱构建技术', 'knowledge_graph', 'intermediate', 22, true, '00000000-0000-0000-0000-000000000000');

-- 插入机器学习基础课程内容
INSERT INTO course_contents (course_id, title, content, content_type, order_index, is_published) VALUES
-- 理论讲解内容
('550e8400-e29b-41d4-a716-446655440001', '什么是机器学习', 
'<h3>机器学习概述</h3>
<p>机器学习是人工智能的一个重要分支，它使计算机能够在没有明确编程的情况下学习和改进。</p>
<h4>主要特点：</h4>
<ul>
<li><strong>数据驱动</strong>：通过大量数据训练模型</li>
<li><strong>自动学习</strong>：算法自动发现数据中的模式</li>
<li><strong>预测能力</strong>：对未见过的数据进行预测</li>
</ul>
<h4>应用领域：</h4>
<p>机器学习广泛应用于图像识别、语音识别、推荐系统、金融风控等领域。</p>', 
'theory', 1, true),

('550e8400-e29b-41d4-a716-446655440001', '监督学习与无监督学习', 
'<h3>学习方式分类</h3>
<h4>监督学习（Supervised Learning）</h4>
<p>使用标记数据进行训练，目标是学习输入到输出的映射关系。</p>
<ul>
<li><strong>分类</strong>：预测离散的类别标签</li>
<li><strong>回归</strong>：预测连续的数值</li>
</ul>
<h4>无监督学习（Unsupervised Learning）</h4>
<p>从无标记数据中发现隐藏的模式和结构。</p>
<ul>
<li><strong>聚类</strong>：将相似的数据点分组</li>
<li><strong>降维</strong>：减少数据的维度</li>
</ul>', 
'theory', 2, true),

-- 算法可视化内容
('550e8400-e29b-41d4-a716-446655440001', '线性回归可视化', 
'演示线性回归算法如何通过最小化损失函数来找到最佳拟合直线。可以调整学习率和迭代次数观察收敛过程。', 
'algorithm', 3, true),

('550e8400-e29b-41d4-a716-446655440001', 'K-means聚类可视化', 
'展示K-means算法的聚类过程，包括初始化质心、分配数据点、更新质心的迭代过程。', 
'algorithm', 4, true),

-- 代码示例内容
('550e8400-e29b-41d4-a716-446655440001', '简单线性回归实现', 
'import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

# 生成示例数据
np.random.seed(42)
X = np.random.randn(100, 1)
y = 2 * X.flatten() + 1 + np.random.randn(100) * 0.1

# 分割训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 创建并训练模型
model = LinearRegression()
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 可视化结果
plt.figure(figsize=(10, 6))
plt.scatter(X_test, y_test, color="blue", label="实际值")
plt.plot(X_test, y_pred, color="red", linewidth=2, label="预测值")
plt.xlabel("特征")
plt.ylabel("目标值")
plt.title("线性回归预测结果")
plt.legend()
plt.show()

print(f"模型系数: {model.coef_[0]:.2f}")
print(f"截距: {model.intercept_:.2f}")', 
'code_example', 5, true),

('550e8400-e29b-41d4-a716-446655440001', 'K-means聚类实现', 
'import numpy as np
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

# 生成示例数据
X, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.60, random_state=0)

# 创建K-means模型
kmeans = KMeans(n_clusters=4, random_state=42)
kmeans.fit(X)

# 获取聚类标签和质心
labels = kmeans.labels_
centers = kmeans.cluster_centers_

# 可视化结果
plt.figure(figsize=(10, 8))
colors = ["red", "blue", "green", "purple"]

for i in range(4):
    cluster_points = X[labels == i]
    plt.scatter(cluster_points[:, 0], cluster_points[:, 1], 
               c=colors[i], label=f"簇 {i+1}", alpha=0.7)

# 绘制质心
plt.scatter(centers[:, 0], centers[:, 1], 
           c="black", marker="x", s=200, linewidths=3, label="质心")

plt.xlabel("特征 1")
plt.ylabel("特征 2")
plt.title("K-means 聚类结果")
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()

print(f"聚类完成，共分为 {len(centers)} 个簇")', 
'code_example', 6, true),

-- 课外延伸内容
('550e8400-e29b-41d4-a716-446655440001', '机器学习发展历史', 
'<h3>机器学习的发展历程</h3>
<h4>早期发展（1950s-1980s）</h4>
<p>机器学习的概念最早可以追溯到1950年代，阿兰·图灵提出了著名的图灵测试。</p>
<h4>统计学习理论（1990s-2000s）</h4>
<p>Vapnik等人发展了统计学习理论，支持向量机（SVM）成为重要算法。</p>
<h4>深度学习时代（2010s-至今）</h4>
<p>深度神经网络的突破带来了人工智能的新浪潮，在图像识别、语音识别等领域取得重大进展。</p>
<h4>推荐阅读</h4>
<ul>
<li>《统计学习方法》- 李航</li>
<li>《机器学习》- 周志华</li>
<li>《Pattern Recognition and Machine Learning》- Christopher Bishop</li>
</ul>', 
'extension', 7, true),

('550e8400-e29b-41d4-a716-446655440001', '前沿研究方向', 
'<h3>机器学习前沿研究</h3>
<h4>联邦学习（Federated Learning）</h4>
<p>在保护数据隐私的前提下，多个参与方协同训练机器学习模型。</p>
<h4>可解释AI（Explainable AI）</h4>
<p>让机器学习模型的决策过程更加透明和可理解。</p>
<h4>自动机器学习（AutoML）</h4>
<p>自动化机器学习流程，包括特征工程、模型选择和超参数优化。</p>
<h4>相关会议和期刊</h4>
<ul>
<li><strong>会议</strong>：ICML, NeurIPS, ICLR, AAAI</li>
<li><strong>期刊</strong>：JMLR, Machine Learning, IEEE TPAMI</li>
</ul>', 
'extension', 8, true);

-- 插入公告数据
INSERT INTO announcements (title, content, priority, is_published, target_audience, created_by) VALUES
('欢迎来到AI教学平台', '欢迎大家使用我们的人工智能教学平台！在这里你可以系统学习AI知识，进行代码实践，完成作业和考试。', 'high', true, 'all', '00000000-0000-0000-0000-000000000000'),
('机器学习基础课程上线', '机器学习基础课程现已上线，包含理论讲解、算法可视化、代码示例和课外延伸四个模块。', 'normal', true, 'students', '00000000-0000-0000-0000-000000000000'),
('平台功能持续更新中', '我们正在不断完善平台功能，包括代码实验环境、作业系统和考试系统，敬请期待！', 'normal', true, 'all', '00000000-0000-0000-0000-000000000000');