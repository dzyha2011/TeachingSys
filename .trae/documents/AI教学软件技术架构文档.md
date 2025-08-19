# 人工智能教学软件技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[Express.js后端服务]
    C --> D[Supabase数据库]
    C --> E[代码执行服务]
    C --> F[文件存储服务]
    
    subgraph "前端层"
        B
    end
    
    subgraph "后端层"
        C
        E
    end
    
    subgraph "数据层"
        D
        F
    end
    
    subgraph "外部服务"
        G[Python代码执行环境]
        H[视频流媒体服务]
    end
    
    E --> G
    C --> H
```

## 2. 技术描述

* **前端**：React\@18 + TypeScript + Tailwind CSS + Vite

* **后端**：Express\@4 + TypeScript + Node.js

* **数据库**：Supabase (PostgreSQL)

* **代码执行**：Docker容器 + Python运行时

* **文件存储**：Supabase Storage

* **身份认证**：Supabase Auth

## 3. 路由定义

| 路由          | 用途               |
| ----------- | ---------------- |
| /           | 首页，显示课程概览和学习进度   |
| /login      | 登录页面，用户身份验证      |
| /register   | 注册页面，新用户注册       |
| /course/:id | 课程学习页面，显示具体课程内容  |
| /lab/:id    | 代码实验页面，在线编程环境    |
| /assignment | 作业系统页面，作业管理和提交   |
| /exam       | 考试系统页面，在线考试功能    |
| /profile    | 个人中心页面，用户信息和学习记录 |
| /teacher    | 教师管理页面，内容管理和学生监控 |
| /admin      | 管理员页面，系统管理功能     |

## 4. API定义

### 4.1 核心API

**用户认证相关**

```
POST /api/auth/login
```

请求参数：

| 参数名      | 参数类型   | 是否必需 | 描述   |
| -------- | ------ | ---- | ---- |
| email    | string | true | 用户邮箱 |
| password | string | true | 用户密码 |

响应参数：

| 参数名     | 参数类型    | 描述      |
| ------- | ------- | ------- |
| success | boolean | 登录是否成功  |
| token   | string  | JWT访问令牌 |
| user    | object  | 用户基本信息  |

**课程内容相关**

```
GET /api/courses
```

响应参数：

| 参数名     | 参数类型   | 描述   |
| ------- | ------ | ---- |
| courses | array  | 课程列表 |
| total   | number | 课程总数 |

```
GET /api/courses/:id/content
```

响应参数：

| 参数名      | 参数类型   | 描述      |
| -------- | ------ | ------- |
| content  | object | 课程详细内容  |
| progress | number | 学习进度百分比 |

**代码执行相关**

```
POST /api/code/execute
```

请求参数：

| 参数名      | 参数类型   | 是否必需  | 描述         |
| -------- | ------ | ----- | ---------- |
| code     | string | true  | Python代码内容 |
| language | string | true  | 编程语言类型     |
| timeout  | number | false | 执行超时时间(秒)  |

响应参数：

| 参数名           | 参数类型    | 描述       |
| ------------- | ------- | -------- |
| success       | boolean | 执行是否成功   |
| output        | string  | 程序输出结果   |
| error         | string  | 错误信息(如有) |
| executionTime | number  | 执行时间(毫秒) |

**作业系统相关**

```
GET /api/assignments
```

响应参数：

| 参数名         | 参数类型  | 描述        |
| ----------- | ----- | --------- |
| assignments | array | 作业列表      |
| submitted   | array | 已提交作业ID列表 |

```
POST /api/assignments/:id/submit
```

请求参数：

| 参数名     | 参数类型   | 是否必需  | 描述     |
| ------- | ------ | ----- | ------ |
| content | string | true  | 作业内容   |
| files   | array  | false | 附件文件列表 |

**考试系统相关**

```
POST /api/exams/generate
```

请求参数：

| 参数名           | 参数类型   | 是否必需 | 描述   |
| ------------- | ------ | ---- | ---- |
| courseId      | string | true | 课程ID |
| difficulty    | string | true | 难度等级 |
| questionCount | number | true | 题目数量 |

响应参数：

| 参数名       | 参数类型   | 描述       |
| --------- | ------ | -------- |
| examId    | string | 考试ID     |
| questions | array  | 题目列表     |
| timeLimit | number | 考试时长(分钟) |

## 5. 服务器架构图

```mermaid
graph TD
    A[客户端请求] --> B[路由层]
    B --> C[认证中间件]
    C --> D[控制器层]
    D --> E[服务层]
    E --> F[数据访问层]
    F --> G[(Supabase数据库)]
    
    D --> H[代码执行服务]
    H --> I[Docker容器]
    
    D --> J[文件服务]
    J --> K[Supabase存储]
    
    subgraph "Express服务器"
        B
        C
        D
        E
        F
    end
    
    subgraph "外部服务"
        H
        I
        J
        K
    end
```

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    USERS ||--o{ USER_PROGRESS : tracks
    USERS ||--o{ ASSIGNMENTS_SUBMISSIONS : submits
    USERS ||--o{ EXAM_RESULTS : takes
    
    COURSES ||--o{ COURSE_CONTENT : contains
    COURSES ||--o{ ASSIGNMENTS : has
    COURSES ||--o{ USER_PROGRESS : tracked_in
    
    ASSIGNMENTS ||--o{ ASSIGNMENTS_SUBMISSIONS : receives
    
    EXAMS ||--o{ EXAM_QUESTIONS : contains
    EXAMS ||--o{ EXAM_RESULTS : generates
    
    EXAM_QUESTIONS ||--o{ QUESTION_OPTIONS : has
    
    USERS {
        uuid id PK
        string email
        string password_hash
        string name
        string role
        timestamp created_at
        timestamp updated_at
    }
    
    COURSES {
        uuid id PK
        string title
        string description
        string category
        integer order_index
        boolean is_active
        timestamp created_at
    }
    
    COURSE_CONTENT {
        uuid id PK
        uuid course_id FK
        string title
        text content
        string content_type
        integer order_index
        json metadata
    }
    
    USER_PROGRESS {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        integer progress_percentage
        timestamp last_accessed
        json completed_sections
    }
    
    ASSIGNMENTS {
        uuid id PK
        uuid course_id FK
        string title
        text description
        timestamp due_date
        integer max_score
        boolean is_active
    }
    
    ASSIGNMENTS_SUBMISSIONS {
        uuid id PK
        uuid assignment_id FK
        uuid user_id FK
        text content
        json files
        integer score
        text feedback
        timestamp submitted_at
    }
    
    EXAMS {
        uuid id PK
        uuid course_id FK
        string title
        integer time_limit
        integer total_questions
        string difficulty
        boolean is_active
    }
    
    EXAM_QUESTIONS {
        uuid id PK
        uuid exam_id FK
        text question_text
        string question_type
        json correct_answer
        integer points
        string difficulty
    }
    
    QUESTION_OPTIONS {
        uuid id PK
        uuid question_id FK
        text option_text
        boolean is_correct
        integer order_index
    }
    
    EXAM_RESULTS {
        uuid id PK
        uuid exam_id FK
        uuid user_id FK
        json answers
        integer total_score
        integer max_score
        timestamp started_at
        timestamp completed_at
    }
```

### 6.2 数据定义语言

**用户表 (users)**

```sql
-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

**课程表 (courses)**

```sql
-- 创建课程表
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    order_index INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_courses_category ON courses(category);
CREATE INDEX idx_courses_order ON courses(order_index);
```

**课程内容表 (course\_content)**

```sql
-- 创建课程内容表
CREATE TABLE course_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    content_type VARCHAR(50) NOT NULL CHECK (content_type IN ('theory', 'code', 'visualization', 'extension')),
    order_index INTEGER NOT NULL,
    metadata JSONB DEFAULT '{}'
);

-- 创建索引
CREATE INDEX idx_course_content_course_id ON course_content(course_id);
CREATE INDEX idx_course_content_order ON course_content(course_id, order_index);
```

**用户进度表 (user\_progress)**

```sql
-- 创建用户进度表
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
    last_accessed TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_sections JSONB DEFAULT '[]',
    UNIQUE(user_id, course_id)
);

-- 创建索引
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_course_id ON user_progress(course_id);
```

**作业表 (assignments)**

```sql
-- 创建作业表
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    due_date TIMESTAMP WITH TIME ZONE,
    max_score INTEGER DEFAULT 100,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_assignments_course_id ON assignments(course_id);
CREATE INDEX idx_assignments_due_date ON assignments(due_date);
```

**初始化数据**

```sql
-- 插入课程数据
INSERT INTO courses (title, description, category, order_index) VALUES
('人工智能绪论', '人工智能的基本概念、发展历程和应用领域', 'introduction', 1),
('逻辑与推理', '命题逻辑、谓词逻辑和推理方法', 'logic', 2),
('搜索与求解', '搜索算法和问题求解方法', 'search', 3),
('监督学习', '回归分析、分类算法等监督学习方法', 'supervised', 4),
('无监督学习', '聚类、降维等无监督学习方法', 'unsupervised', 5),
('深度学习', '神经网络和深度学习算法', 'deep_learning', 6);

-- 插入管理员用户
INSERT INTO users (email, password_hash, name, role) VALUES
('admin@ai-edu.com', '$2b$10$example_hash', '系统管理员', 'admin');
```

