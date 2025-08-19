import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Book, Code, Play, ExternalLink, ChevronLeft, ChevronRight, BookOpen, Lightbulb } from 'lucide-react';
import { supabase } from '../lib/auth';
import { Course as CourseType, CourseContent } from '../../shared/types';
import { toast } from 'sonner';

interface CoursePageProps {}

const Course: React.FC<CoursePageProps> = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<CourseType | null>(null);
  const [content, setContent] = useState<CourseContent[]>([]);
  const [activeTab, setActiveTab] = useState<'theory' | 'visualization' | 'code' | 'extension'>('theory');
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (id) {
      fetchCourseData();
    }
  }, [id]);

  const fetchCourseData = async () => {
    try {
      setLoading(true);
      
      // 获取课程基本信息
      const { data: courseData, error: courseError } = await supabase
        .from('courses')
        .select('*')
        .eq('id', id)
        .single();

      if (courseError) throw courseError;
      setCourse(courseData);

      // 获取课程内容
      const { data: contentData, error: contentError } = await supabase
        .from('course_content')
        .select('*')
        .eq('course_id', id)
        .order('order_index');

      if (contentError) throw contentError;
      setContent(contentData || []);

      // 获取用户学习进度
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: progressData } = await supabase
          .from('user_progress')
          .select('progress_percentage')
          .eq('user_id', user.id)
          .eq('course_id', id)
          .single();
        
        if (progressData) {
          setProgress(progressData.progress_percentage);
        }
      }
    } catch (error) {
      console.error('Error fetching course data:', error);
      toast.error('加载课程数据失败');
    } finally {
      setLoading(false);
    }
  };

  const updateProgress = async (newProgress: number) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase
        .from('user_progress')
        .upsert({
          user_id: user.id,
          course_id: id,
          progress_percentage: newProgress,
          last_accessed: new Date().toISOString()
        });

      if (error) throw error;
      setProgress(newProgress);
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  const getCurrentContent = () => {
    return content.filter(item => item.content_type === activeTab);
  };

  const handleNext = () => {
    const currentContent = getCurrentContent();
    if (currentContentIndex < currentContent.length - 1) {
      setCurrentContentIndex(currentContentIndex + 1);
    } else {
      // 切换到下一个标签页
      const tabs = ['theory', 'visualization', 'code', 'extension'] as const;
      const currentTabIndex = tabs.indexOf(activeTab);
      if (currentTabIndex < tabs.length - 1) {
        setActiveTab(tabs[currentTabIndex + 1]);
        setCurrentContentIndex(0);
      }
    }
    
    // 更新进度
    const totalContent = content.length;
    const completedContent = content.findIndex(item => 
      item.content_type === activeTab && 
      content.indexOf(item) === currentContentIndex + 1
    );
    if (completedContent !== -1) {
      const newProgress = Math.min(100, Math.round((completedContent / totalContent) * 100));
      updateProgress(newProgress);
    }
  };

  const handlePrevious = () => {
    if (currentContentIndex > 0) {
      setCurrentContentIndex(currentContentIndex - 1);
    } else {
      // 切换到上一个标签页
      const tabs = ['theory', 'visualization', 'code', 'extension'] as const;
      const currentTabIndex = tabs.indexOf(activeTab);
      if (currentTabIndex > 0) {
        const prevTab = tabs[currentTabIndex - 1];
        setActiveTab(prevTab);
        const prevContent = content.filter(item => item.content_type === prevTab);
        setCurrentContentIndex(prevContent.length - 1);
      }
    }
  };

  const renderTabContent = () => {
    const currentContent = getCurrentContent();
    const currentItem = currentContent[currentContentIndex];

    if (!currentItem) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p>暂无内容</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'theory':
        return (
          <div className="prose max-w-none">
            <h3 className="text-xl font-semibold mb-4">{currentItem.title}</h3>
            <div 
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: currentItem.content }}
            />
          </div>
        );
      
      case 'visualization':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{currentItem.title}</h3>
            <div className="bg-gray-50 rounded-lg p-6 min-h-96">
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Play className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <p className="text-gray-600">算法可视化演示</p>
                  <p className="text-sm text-gray-500 mt-2">点击播放按钮开始演示</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center space-x-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Play className="w-4 h-4 inline mr-2" />
                播放
              </button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                重置
              </button>
            </div>
          </div>
        );
      
      case 'code':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{currentItem.title}</h3>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-green-400 text-sm">
                <code>{currentItem.content}</code>
              </pre>
            </div>
            <div className="flex justify-end space-x-2">
              <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                复制代码
              </button>
              <button className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors">
                运行代码
              </button>
            </div>
          </div>
        );
      
      case 'extension':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{currentItem.title}</h3>
            <div className="text-gray-700 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: currentItem.content }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <h4 className="font-semibold mb-2 flex items-center">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  相关论文
                </h4>
                <p className="text-sm text-gray-600">深入了解相关学术研究</p>
              </div>
              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <h4 className="font-semibold mb-2 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  拓展阅读
                </h4>
                <p className="text-sm text-gray-600">更多学习资源和材料</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载课程内容中...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">课程不存在</p>
          <button 
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const currentContent = getCurrentContent();
  const tabIcons = {
    theory: Book,
    visualization: Lightbulb,
    code: Code,
    extension: ExternalLink
  };

  const tabLabels = {
    theory: '理论讲解',
    visualization: '算法可视化',
    code: '代码示例',
    extension: '课外延伸'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 课程头部 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                <p className="text-gray-600 mt-1">{course.description}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">学习进度</p>
                <p className="text-lg font-semibold text-blue-600">{progress}%</p>
              </div>
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 左侧标签页导航 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-8">
              <h3 className="font-semibold text-gray-900 mb-4">课程内容</h3>
              <nav className="space-y-2">
                {Object.entries(tabLabels).map(([key, label]) => {
                  const Icon = tabIcons[key as keyof typeof tabIcons];
                  const isActive = activeTab === key;
                  const hasContent = content.some(item => item.content_type === key);
                  
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setActiveTab(key as any);
                        setCurrentContentIndex(0);
                      }}
                      disabled={!hasContent}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                          : hasContent
                          ? 'text-gray-700 hover:bg-gray-50'
                          : 'text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{label}</span>
                      {hasContent && (
                        <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                          {content.filter(item => item.content_type === key).length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* 右侧内容区域 */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm">
              {/* 内容头部 */}
              <div className="border-b px-6 py-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {tabLabels[activeTab]}
                  </h2>
                  {currentContent.length > 0 && (
                    <span className="text-sm text-gray-500">
                      {currentContentIndex + 1} / {currentContent.length}
                    </span>
                  )}
                </div>
              </div>

              {/* 内容主体 */}
              <div className="p-6">
                {renderTabContent()}
              </div>

              {/* 导航按钮 */}
              {currentContent.length > 0 && (
                <div className="border-t px-6 py-4 flex justify-between">
                  <button
                    onClick={handlePrevious}
                    disabled={activeTab === 'theory' && currentContentIndex === 0}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>上一个</span>
                  </button>
                  
                  <button
                    onClick={handleNext}
                    disabled={activeTab === 'extension' && currentContentIndex === currentContent.length - 1}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <span>下一个</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;