// 共享类型定义

// 用户相关类型
export interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  role: 'student' | 'teacher' | 'admin';
  avatarUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: User;
  message?: string;
  error?: string;
}

// 课程相关类型
export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  order_index: number;
  is_active: boolean;
  created_at: string;
}

export interface CourseContent {
  id: string;
  course_id: string;
  title: string;
  content: string;
  content_type: 'theory' | 'code' | 'visualization' | 'extension';
  order_index: number;
  metadata: Record<string, any>;
}

// 用户进度类型
export interface UserProgress {
  id: string;
  user_id: string;
  course_id: string;
  progress_percentage: number;
  last_accessed: string;
  completed_sections: string[];
}

// 作业相关类型
export interface Assignment {
  id: string;
  course_id: string;
  title: string;
  description: string;
  due_date: string;
  max_score: number;
  is_active: boolean;
  created_at: string;
}

export interface AssignmentSubmission {
  id: string;
  assignment_id: string;
  user_id: string;
  content: string;
  files: any[];
  score?: number;
  feedback?: string;
  submitted_at: string;
}

// 考试相关类型
export interface Exam {
  id: string;
  course_id: string;
  title: string;
  time_limit: number;
  total_questions: number;
  difficulty: string;
  is_active: boolean;
}

export interface ExamQuestion {
  id: string;
  exam_id: string;
  question_text: string;
  question_type: 'multiple_choice' | 'true_false' | 'short_answer' | 'code';
  correct_answer: any;
  points: number;
  difficulty: string;
}

export interface QuestionOption {
  id: string;
  question_id: string;
  option_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface ExamResult {
  id: string;
  exam_id: string;
  user_id: string;
  answers: Record<string, any>;
  total_score: number;
  max_score: number;
  started_at: string;
  completed_at: string;
}

// 代码执行相关类型
export interface CodeExecutionRequest {
  code: string;
  language: string;
  timeout?: number;
}

export interface CodeExecutionResponse {
  success: boolean;
  output?: string;
  error?: string;
  executionTime?: number;
}

// API响应类型
export interface Announcement {
  id: string;
  title: string;
  content: string;
  author_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}