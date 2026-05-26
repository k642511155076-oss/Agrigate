import { useState } from 'react';
import { Newspaper, Calendar, Eye, User, ArrowLeft, ArrowUpRight, Award, MessageSquare } from 'lucide-react';
import { NewsPost } from '../types';

interface NewsHandbookProps {
  news: NewsPost[];
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export default function NewsHandbook({ news, triggerToast }: NewsHandbookProps) {
  const [selectedNewsId, setSelectedNewsId] = useState<number | null>(null);
  const [selectedTag, setSelectedTag] = useState<string>('Tất cả');

  const selectedPost = news.find(p => p.id === selectedNewsId);

  // Exclude duplicate tags
  const tagsList = ['Tất cả', ...Array.from(new Set(news.map(p => p.tag)))];

  const handleOpenPost = (id: number) => {
    setSelectedNewsId(id);
    triggerToast('Đang hiển thị bài viết tiêu điểm...', 'success');
  };

  const handleClosePost = () => {
    setSelectedNewsId(null);
    window.scrollTo(0, 0);
  };

  // Filter list by tags
  const filteredPosts = selectedTag === 'Tất cả' 
    ? news 
    : news.filter(p => p.tag === selectedTag);

  return (
    <div id="view-agricultural-news" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 select-none">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {!selectedPost ? (
          /* NEWS MAGAZINE CATALOG INDEX views */
          <>
            {/* Header banner brand */}
            <div className="text-center space-y-2">
              <span className="text-3xl">📰</span>
              <h3 id="news-magazine-title" className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">
                Tin Tức Nông Nghiệp & Điểm Báo Quốc Tế
              </h3>
              <p className="text-xs text-slate-400 font-semibold max-w-md mx-auto">
                Cập nhật nhanh biến động giá, hướng kỹ thuật trồng trọt lúa sầu riêng, và danh mục cấm MRLs chuẩn châu Âu.
              </p>
            </div>

            {/* Quick TAG filters bar list */}
            <div className="flex flex-wrap gap-1.5 justify-center">
              {tagsList.map((tag) => (
                <button
                  key={tag}
                  id={`btn-news-tag-${tag}`}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-colors cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Grid display publications */}
            <div id="news-articles-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-5.5 pt-4">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  id={`news-card-${post.id}`}
                  onClick={() => handleOpenPost(post.id)}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer"
                >
                  {/* Aspect-video top banners images */}
                  <div className="h-44 w-full relative">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover" 
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 text-[9px] font-extrabold bg-slate-900/80 backdrop-blur-sm text-emerald-400 tracking-wide uppercase rounded">
                      {post.tag}
                    </span>
                  </div>

                  {/* Main Content titles summary */}
                  <div className="p-5 flex-grow space-y-2.5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {post.views} lượt xem
                      </span>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-800 leading-snug line-clamp-2 hover:text-emerald-700 transition-colors">
                      {post.title}
                    </h4>

                    <p className="text-xs text-slate-500 line-clamp-3 font-semibold leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  {/* Author meta bottom footer */}
                  <div className="px-5 py-3.5 border-t border-slate-50 bg-slate-50/50 flex justify-between items-center text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>✍️ {post.author.split(' - ')[0]}</span>
                    <span className="text-emerald-600 hover:underline flex items-center gap-0.5 font-bold">
                      Đọc tiếp
                      <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* READ SINGLE POST FULL DETAILED VIEWPORT */
          <article id="news-magazine-viewport" className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden select-none">
            
            {/* Top Back buttons banner */}
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <button
                id="btn-close-article"
                onClick={handleClosePost}
                className="flex items-center gap-2 text-sm font-bold text-slate-650 hover:text-slate-800 cursor-pointer bg-white border border-slate-205 px-3 py-1.5 rounded-xl transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại mục lục
              </button>
              
              <span className="px-3 py-1 text-[10px] font-black rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 uppercase tracking-widest">
                {selectedPost.tag}
              </span>
            </div>

            {/* Giant Graphic Header (H-80) */}
            <div className="h-[280px] w-full relative">
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent flex items-end p-8">
                <div className="space-y-2 max-w-3xl">
                  <span className="inline-flex px-2 py-0.5 rounded bg-emerald-500 text-slate-950 text-[10px] font-black uppercase">
                    POST TIÊU ĐIỂM
                  </span>
                  <h3 className="text-lg sm:text-2xl font-black text-white leading-tight drop-shadow-sm">
                    {selectedPost.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Article Meta parameters */}
            <div className="px-8 py-4 bg-slate-50 border-b border-slate-100 flex flex-wrap gap-x-8 gap-y-2 text-xs font-bold text-slate-400 capitalize">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4 text-slate-500" />
                Người viết: <strong className="text-slate-700">{selectedPost.author}</strong>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-slate-500" />
                Cập nhật: <strong className="text-slate-700">{selectedPost.date}</strong>
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4 text-slate-500" />
                Phát tín: <strong className="text-slate-705">{selectedPost.views} lượt xem</strong>
              </span>
            </div>

            {/* Article paragraphs */}
            <div id="article-content-body" className="p-8 space-y-5.5 text-slate-700 text-sm leading-relaxed font-semibold max-w-3xl mx-auto">
              
              {/* Highlight box */}
              <blockquote className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-xl text-emerald-900 italic font-medium">
                "{selectedPost.summary}"
              </blockquote>

              {/* Render each paragraph block */}
              {selectedPost.content.map((para, paraIdx) => (
                <p key={paraIdx} className="text-slate-650 leading-relaxed text-sm">
                  {para}
                </p>
              ))}

              {/* End of content line separator */}
              <div className="pt-8 border-t border-slate-100 flex flex-col items-center gap-4">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest text-center">
                  --- Hết bài viết thông tin ---
                </p>
                <button
                  id="btn-return-news-footer"
                  onClick={handleClosePost}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  ← Trở về Catalog báo chí
                </button>
              </div>

            </div>

          </article>
        )}

      </div>
    </div>
  );
}
