import { useEffect, useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { forumService } from "../services/api";
import { useAppSelector } from "../state/hooks";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import clsx from "clsx";

const MATERIAL_ICONS: Record<string, { icon: string; cls: string }> = {
  pdf: { icon: "📄", cls: "badge-pdf" },
  video: { icon: "▶️", cls: "badge-video" },
  code: { icon: "💻", cls: "badge-code" },
  link: { icon: "🔗", cls: "badge-link" },
  text: { icon: "💬", cls: "badge-text" },
};

const ROLE_LABELS: Record<string, string> = {
  mentor: "Mentor", alumni: "Mezun", ambassador: "Elçi", student: "Öğrenci"
};

const CONTENT_TYPES = [
  { value: "", label: "Tümü" },
  { value: "discussion", label: "Tartışma" },
  { value: "note", label: "Not Deposu" },
  { value: "exam", label: "Sınav Arşivi" },
  { value: "project", label: "Proje" },
  { value: "announcement", label: "Duyuru" },
];

const UNIVERSITIES_LIST = ["İTÜ", "ODTÜ", "Boğaziçi", "Hacettepe", "Koç", "Sabancı", "Bilkent", "Ankara"];

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}dk önce`;
  if (m < 1440) return `${Math.floor(m / 60)}s önce`;
  return `${Math.floor(m / 1440)}g önce`;
}

export default function Forum() {
  useDocumentTitle("Forum | Kampüs Otağı");
  const { user } = useAppSelector((s) => s.auth);
  const navigate = useNavigate();

  const [categories, setCategories] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("");
  const [activeContentType, setActiveContentType] = useState("");
  const [university, setUniversity] = useState("");
  const [search, setSearch] = useState("");
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", content: "", content_type: "discussion", material_type: "text" });

  const loadData = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (activeCategory) params.category = activeCategory;
      if (activeContentType) params.content_type = activeContentType;
      if (university) params.university = university;
      if (search) params.search = search;
      const [cats, postsData] = await Promise.all([
        categories.length ? Promise.resolve(categories) : forumService.getCategories(),
        forumService.getPosts(params),
      ]);
      setCategories(cats.results || cats);
      setPosts(postsData.results || postsData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, [activeCategory, activeContentType, university]);

  const handleSearch = (e: FormEvent) => { e.preventDefault(); loadData(); };

  const handleNewPost = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return navigate("/login");
    const cat = categories.find((c) => c.slug === activeCategory) || categories[0];
    await forumService.createPost({ ...newPost, category_id: cat?.id });
    setShowNewPost(false);
    setNewPost({ title: "", content: "", content_type: "discussion", material_type: "text" });
    loadData();
  };

  return (
    <div className="min-h-screen dark:bg-[#0a0f1e]">
      {/* Hero banner */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-teal-600 via-teal-500 to-indigo-600 dark:border-slate-700">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Forum & Akademik Paylaşım</h1>
              <p className="mt-1 text-sm text-teal-100">Ders notları, sınav arşivleri, projeler ve topluluk tartışmaları</p>
            </div>
            <button
              onClick={() => user ? setShowNewPost(true) : navigate("/login")}
              className="flex items-center gap-2 rounded-xl bg-white/20 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/30"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Gönderi Paylaş
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex gap-6 lg:items-start">
          {/* Sidebar */}
          <aside className="hidden w-56 shrink-0 lg:block">
            {/* Categories */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Kategoriler</h3>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveCategory("")}
                  className={clsx("flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition", activeCategory === "" ? "bg-teal-50 font-semibold text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800")}
                >
                  <span>🌐</span> Tüm Kategoriler
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={clsx("flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition", activeCategory === cat.slug ? "bg-teal-50 font-semibold text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800")}
                  >
                    <span>{cat.icon}</span>
                    <span className="flex-1 text-left">{cat.name}</span>
                    <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">{cat.post_count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* University filter */}
            <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Üniversite</h3>
              <div className="space-y-1">
                <button onClick={() => setUniversity("")} className={clsx("flex w-full rounded-lg px-3 py-1.5 text-left text-sm transition", !university ? "font-semibold text-teal-600 dark:text-teal-400" : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800")}>Tümü</button>
                {UNIVERSITIES_LIST.map((u) => (
                  <button key={u} onClick={() => setUniversity(u)} className={clsx("flex w-full rounded-lg px-3 py-1.5 text-left text-sm transition", university === u ? "font-semibold text-teal-600 dark:text-teal-400" : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800")}>{u}</button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="min-w-0 flex-1">
            {/* Search + content type tabs */}
            <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <form onSubmit={handleSearch} className="mb-3 flex gap-2">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Ders, bölüm, konu ara..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                />
                <button type="submit" className="rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">Ara</button>
              </form>
              <div className="flex gap-1 overflow-x-auto pb-1">
                {CONTENT_TYPES.map((ct) => (
                  <button
                    key={ct.value}
                    onClick={() => setActiveContentType(ct.value)}
                    className={clsx("shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition", activeContentType === ct.value ? "bg-teal-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700")}
                  >
                    {ct.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Posts */}
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="text-2xl">📭</p>
                <p className="mt-2 text-slate-500">Bu kategoride henüz içerik yok.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {posts.map((post) => {
                  const mat = MATERIAL_ICONS[post.material_type] || MATERIAL_ICONS.text;
                  return (
                    <Link
                      key={post.id}
                      to={`/forum/${post.id}`}
                      className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-teal-700"
                    >
                      {post.is_pinned && (
                        <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
                          📌 Sabitlenmiş
                        </span>
                      )}
                      <div className="flex items-start gap-3">
                        <img
                          src={post.author?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author?.username}`}
                          alt={post.author?.username}
                          className="h-9 w-9 shrink-0 rounded-full bg-slate-200"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={clsx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium", mat.cls)}>
                              {mat.icon} {post.material_type?.toUpperCase()}
                            </span>
                            {post.is_verified && (
                              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">✓ Doğrulanmış</span>
                            )}
                            {post.category && (
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">{post.category.name}</span>
                            )}
                          </div>
                          <h2 className="mt-1 line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">{post.title}</h2>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{post.content}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                            <span className="font-medium text-slate-600 dark:text-slate-300">
                              {post.author?.first_name || post.author?.username}
                              {post.author?.is_verified && <span className="ml-1 text-teal-500">✓</span>}
                              {" · "}<span className="font-normal text-slate-400">{ROLE_LABELS[post.author?.role] || "Öğrenci"}</span>
                            </span>
                            {post.university && <span>🏛️ {post.university}</span>}
                            <span>💬 {post.comment_count || 0}</span>
                            <span>👁 {post.views}</span>
                            <span>⬆️ {post.upvotes}</span>
                            <span className="ml-auto">{timeAgo(post.created_at)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      {showNewPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900 animate-slide-up">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold dark:text-white">Yeni Gönderi</h3>
              <button onClick={() => setShowNewPost(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">✕</button>
            </div>
            <form onSubmit={handleNewPost} className="space-y-3">
              <input required value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} placeholder="Başlık..." className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              <textarea required rows={4} value={newPost.content} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })} placeholder="İçerik..." className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              <div className="grid grid-cols-2 gap-3">
                <select value={newPost.content_type} onChange={(e) => setNewPost({ ...newPost, content_type: e.target.value })} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                  {CONTENT_TYPES.slice(1).map((ct) => <option key={ct.value} value={ct.value}>{ct.label}</option>)}
                </select>
                <select value={newPost.material_type} onChange={(e) => setNewPost({ ...newPost, material_type: e.target.value })} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                  <option value="text">Metin</option>
                  <option value="pdf">PDF</option>
                  <option value="video">Video</option>
                  <option value="code">Kod</option>
                  <option value="link">Link</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowNewPost(false)} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium dark:border-slate-700 dark:text-slate-300">İptal</button>
                <button type="submit" className="flex-1 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 py-2.5 text-sm font-semibold text-white">Paylaş</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
