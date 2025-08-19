import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuthStore';
import Navbar from '../components/Navbar';
import ProtectedRoute from '../components/ProtectedRoute';
import { 
  BookOpen, 
  Code, 
  FileText, 
  GraduationCap, 
  TrendingUp, 
  Clock, 
  Award, 
  Users,
  Bell,
  Calendar,
  Target,
  ChevronRight,
  Play
} from 'lucide-react';
import { supabase } from '../lib/auth';
import { Course, Announcement, UserProgress } from '../../shared/types';

const Home: React.FC = () => {
  const { user } = useAuthStore();
  const [courses, setCourses] = useState<Course[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 获取课程数据
        const { data: coursesData } = await supabase
          .from('courses')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        // 获取公告数据
        const { data: announcementsData } = await supabase
          .from('announcements')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false })
          .limit(5);

        // 获取用户学习进度
        if (user) {
          const { data: progressData } = await supabase
            .from('user_progress')
            .select(`
              *,
              courses:course_id (
                title,
                description
              )
            `)
            .eq('user_id', user.id);

          setUserProgress(progressData || []);
        }

        setCourses(coursesData || []);
        setAnnouncements(announcementsData || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const quickActions = [
    {
      title: '课程学习',
      description: '开始学习AI理论知识',
      icon: BookOpen,
      href: '/courses',
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      title: '代码实验',
      description: '在线编程实践',
      icon: Code,
      href: '/lab',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600'
    },
    {
      title: '作业提交',
      description: '查看和提交作业',
      icon: FileText,
      href: '/assignments',
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600'
    },
    {
      title: '在线考试',
      description: '参加课程考试',
      icon: GraduationCap,
      href: '/exams',
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600'
    }
  ];

  const getProgressPercentage = () => {
    if (userProgress.length === 0) return 0;
    const totalProgress = userProgress.reduce((sum, progress) => sum + progress.progress_percentage, 0);
    return Math.round(totalProgress / userProgress.length);
  };

  const getCompletedCourses = () => {
    return userProgress.filter(progress => progress.progress_percentage === 100).length;
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              欢迎回来，{user?.fullName}！
            </h1>
            <p className="text-gray-600">
              继续您的AI学习之旅，探索人工智能的无限可能
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">快速操作</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickActions.map((action) => {
                    const IconComponent = action.icon;
                    return (
                      <Link
                        key={action.title}
                        to={action.href}
                        className={`group p-6 rounded-lg ${action.color} ${action.hoverColor} text-white transition-all duration-200 transform hover:scale-105`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <IconComponent className="h-8 w-8" />
                          <ChevronRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <h3 className="text-lg font-semibold mb-1">{action.title}</h3>
                        <p className="text-sm opacity-90">{action.description}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Recent Courses */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">推荐课程</h2>
                  <Link 
                    to="/courses" 
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                  >
                    查看全部
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.slice(0, 4).map((course) => {
                    const progress = userProgress.find(p => p.course_id === course.id);
                    return (
                      <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{course.title}</h3>
                            <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            course.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                            course.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {course.difficulty === 'beginner' ? '初级' :
                             course.difficulty === 'intermediate' ? '中级' : '高级'}
                          </span>
                        </div>
                        
                        {progress && (
                          <div className="mb-3">
                            <div className="flex justify-between text-sm text-gray-600 mb-1">
                              <span>学习进度</span>
                              <span>{progress.progress_percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${progress.progress_percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                        
                        <Link
                          to={`/courses/${course.id}`}
                          className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          <Play className="h-4 w-4 mr-1" />
                          {progress ? '继续学习' : '开始学习'}
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Learning Stats */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">学习统计</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">总体进度</p>
                        <p className="text-xs text-gray-500">所有课程平均</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-blue-600">{getProgressPercentage()}%</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Award className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">已完成课程</p>
                        <p className="text-xs text-gray-500">100%完成度</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-green-600">{getCompletedCourses()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Target className="h-5 w-5 text-orange-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">进行中课程</p>
                        <p className="text-xs text-gray-500">正在学习</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-orange-600">
                      {userProgress.filter(p => p.progress_percentage > 0 && p.progress_percentage < 100).length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Announcements */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">最新公告</h3>
                  <Bell className="h-5 w-5 text-gray-400" />
                </div>
                <div className="space-y-3">
                  {announcements.length > 0 ? (
                    announcements.map((announcement) => (
                      <div key={announcement.id} className="border-l-4 border-blue-500 pl-4 py-2">
                        <h4 className="text-sm font-medium text-gray-900 mb-1">
                          {announcement.title}
                        </h4>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {announcement.content}
                        </p>
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(announcement.created_at).toLocaleDateString('zh-CN')}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      暂无公告
                    </p>
                  )}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">快速链接</h3>
                <div className="space-y-2">
                  <Link 
                    to="/profile" 
                    className="flex items-center p-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <Users className="h-4 w-4 mr-3" />
                    个人中心
                  </Link>
                  <Link 
                    to="/assignments" 
                    className="flex items-center p-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <FileText className="h-4 w-4 mr-3" />
                    我的作业
                  </Link>
                  <Link 
                    to="/exams" 
                    className="flex items-center p-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <GraduationCap className="h-4 w-4 mr-3" />
                    考试中心
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default Home;