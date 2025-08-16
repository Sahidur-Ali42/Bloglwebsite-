// ModernBlog.jsx
// Single-file React component (default export) built with Tailwind CSS classes.
// Usage:
// 1) Paste into a React project (Vite / Create React App / Next.js). Ensure Tailwind CSS is configured.
// 2) Install lucide-react for icons: `npm install lucide-react` (optional — you can replace icons with SVGs).
// 3) This file is self-contained for UI and sample data. Replace sample posts with your CMS or Markdown/MDX data.

import React, { useMemo, useState } from "react";
import { Menu, X, Twitter, Instagram, Facebook } from "lucide-react";

const samplePosts = [
  {
    id: 1,
    title: "Minimal Productivity Rituals That Actually Work",
    excerpt:
      "Small, repeatable systems beat motivation. Learn 6 simple rituals to get more done without burning out.",
    content:
      "Start small. The best rituals don't ask for heroics — they ask for repetition.\n\nRitual 1: Start with a single 10-minute task.\n\nRitual 2: Pair a trigger with the task (e.g., next to your morning coffee).\n\nOver time these tiny habits compound and create focus without friction.",
    author: "Ayesha Khan",
    date: "2025-06-18",
    category: "Personal Growth",
    tags: ["habits", "productivity", "focus"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f0b6a5d0e9d0b5a9b1a8b1a5f3f9c3c",
    featured: true,
  },
  {
    id: 2,
    title: "Designing Lightweight Systems for Deep Work",
    excerpt:
      "How to design your environment, schedule, and tooling to protect thinking time and ship meaningful work.",
    content:
      "Ask which decisions you can remove from your day. Remove friction for important work.\n\nUse time-blocking. Batch similar tasks. Keep a lightweight TODO that you trust.",
    author: "Ravi Sharma",
    date: "2025-07-05",
    category: "Productivity",
    tags: ["deep work", "systems"],
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=5b7a8b3e2b2b2b2b2c2d2b2b2a2a2a2a",
    featured: true,
  },
  {
    id: 3,
    title: "A Gentle Guide to Building self-control",
    excerpt:
      "Self-control is a skill — treat it like a muscle and train it with progressive difficulty.",
    content:
      "Set clear, attractive goals and build tiny experiments to test willpower.\n\nProgress is often invisible — measure inputs more than outputs.",
    author: "Champa Begum",
    date: "2025-05-22",
    category: "Personal Growth",
    tags: ["self-control", "habits"],
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f7g8h9i0j",
    featured: false,
  },
  {
    id: 4,
    title: "The Art of Short Notes: Capture, Clarify, Create",
    excerpt:
      "Capture ideas quickly, clarify them later, and turn notes into small projects or blog posts.",
    content:
      "Your notes are raw material. Keep them short and actionable.\n\nA daily 10-minute review turns a pile of notes into an engine for ideas.",
    author: "Maya Rao",
    date: "2025-07-15",
    category: "Writing",
    tags: ["notes", "writing"],
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcdef1234567890",
    featured: false,
  },
  {
    id: 5,
    title: "Tiny Mornings for Big Days",
    excerpt:
      "How a 20-minute morning routine sets the tempo for a focused, high-energy day.",
    content:
      "Not everyone needs a long ritual. Pick 3 small moves: movement, one deep task, and an accountability note.",
    author: "Ravi Sharma",
    date: "2025-04-02",
    category: "Lifestyle",
    tags: ["morning routine", "energy"],
    image:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcd1234efgh5678",
    featured: false,
  },
];

export default function ModernBlog() {
  const [route, setRoute] = useState({ name: "home", postId: null });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [subscribed, setSubscribed] = useState(false);

  const categories = useMemo(() => {
    const s = new Set(samplePosts.map((p) => p.category));
    return Array.from(s);
  }, []);

  const tags = useMemo(() => {
    const t = new Set(samplePosts.flatMap((p) => p.tags));
    return Array.from(t).slice(0, 20);
  }, []);

  const sortedPosts = useMemo(() => {
    return [...samplePosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  const featured = sortedPosts.filter((p) => p.featured).slice(0, 2);
  const recent = sortedPosts;

  function openPost(id) {
    setRoute({ name: "post", postId: id });
    if (typeof window !== "undefined" && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMobileOpen(false);
  }

  function goHome() {
    setRoute({ name: "home", postId: null });
    setSelectedCategory(null);
    if (typeof window !== "undefined" && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSubscribe(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const emailInput = form.elements && form.elements.email ? form.elements.email : null;
    const email = emailInput ? String(emailInput.value || "").trim() : "";
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      if (typeof window !== "undefined" && window.alert) window.alert("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    if (emailInput) emailInput.value = "";
  }

  const filteredPosts = selectedCategory ? recent.filter((p) => p.category === selectedCategory) : recent;

  if (route.name === "post") {
    const post = samplePosts.find((p) => p.id === route.postId);
    if (!post) return <div className="p-8">Post not found</div>;

    return (
      <div className="min-h-screen bg-white text-slate-800 scroll-smooth">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-gradient-to-br from-indigo-400 to-sky-300 flex items-center justify-center text-white font-bold">B</div>
              <div>
                <h1 className="text-lg font-semibold">BrightLens Blog</h1>
                <p className="text-xs text-slate-500">Thoughtful writing on focus & growth</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-6 items-center text-sm">
              <button onClick={goHome} className="hover:text-indigo-600">Home</button>
              <button className="hover:text-indigo-600">About</button>
              <button className="hover:text-indigo-600">Blog Posts</button>
              <button className="hover:text-indigo-600">Contact</button>
            </nav>
            <div className="md:hidden">
              <button aria-label="open menu" onClick={() => setMobileOpen((v) => !v)} className="p-2 rounded-md border">
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <article className="md:col-span-2">
            <img src={post.image || "https://via.placeholder.com/1200x600?text=Image"} alt="" className="rounded-lg shadow-sm object-cover max-h-80 w-full" />
            <h2 className="mt-6 text-3xl font-extrabold leading-tight">{post.title}</h2>
            <div className="mt-3 text-sm text-slate-500">
              <span>{new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
              <span className="mx-2">•</span>
              <span>{post.author}</span>
              <span className="mx-2">•</span>
              <span className="px-2 py-1 bg-slate-100 rounded text-xs">{post.category}</span>
            </div>

            <div className="mt-6 prose max-w-none text-slate-700 leading-relaxed">
              {post.content.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button onClick={goHome} className="px-4 py-2 border rounded-md hover:bg-slate-50">← Back</button>
              <div className="flex items-center gap-3 text-slate-500">
                <span className="text-sm">Share</span>
                <Twitter size={18} />
                <Facebook size={18} />
                <Instagram size={18} />
              </div>
            </div>
          </article>

          <aside className="md:col-span-1">
            <div className="sticky top-6 space-y-6">
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold">Subscribe</h3>
                <p className="text-sm text-slate-500">Get monthly essays and practical tips.</p>
                {subscribed ? (
                  <div className="mt-3 text-sm text-green-600">Thanks — you're subscribed!</div>
                ) : (
                  <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                    <input name="email" type="email" required placeholder="you@domain.com" className="flex-1 rounded-md border px-3 py-2 text-sm" />
                    <button className="px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">Join</button>
                  </form>
                )}
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold">Categories</h4>
                <div className="mt-3 flex flex-col gap-2 text-sm">
                  <button onClick={() => setSelectedCategory(null)} className={`text-left ${selectedCategory === null ? 'font-semibold' : 'text-slate-600'}`}>All</button>
                  {categories.map((c) => (
                    <button key={c} onClick={() => setSelectedCategory(c)} className={`text-left ${selectedCategory === c ? 'font-semibold' : 'text-slate-600'}`}>{c}</button>
                  ))}
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold">Recent Posts</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {recent.slice(0, 4).map((p) => (
                    <li key={p.id}>
                      <button onClick={() => openPost(p.id)} className="text-left hover:underline">{p.title}</button>
                      <div className="text-xs text-slate-500">{new Date(p.date).toLocaleDateString()}</div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold">Tags</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-slate-100 rounded">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </main>

        <footer className="border-t mt-12">
          <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-slate-500">© {new Date().getFullYear()} BrightLens Blog</div>
            <div className="flex items-center gap-3">
              <Twitter size={18} />
              <Facebook size={18} />
              <Instagram size={18} />
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 scroll-smooth">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-gradient-to-br from-indigo-400 to-sky-300 flex items-center justify-center text-white font-bold">B</div>
            <div>
              <h1 className="text-lg font-semibold">BrightLens Blog</h1>
              <p className="text-xs text-slate-500">Thoughtful writing on focus & growth</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <button onClick={goHome} className="hover:text-indigo-600">Home</button>
            <button className="hover:text-indigo-600">About</button>
            <button className="hover:text-indigo-600">Blog Posts</button>
            <button className="hover:text-indigo-600">Contact</button>
          </nav>

          <div className="md:hidden">
            <button aria-label="open menu" onClick={() => setMobileOpen((v) => !v)} className="p-2 rounded-md border">
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t">
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              <button onClick={goHome} className="text-left">Home</button>
              <button className="text-left">About</button>
              <button className="text-left">Blog Posts</button>
              <button className="text-left">Contact</button>

              <div className="pt-2">
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input name="email" type="email" required placeholder="you@domain.com" className="flex-1 rounded-md border px-3 py-2 text-sm" />
                  <button className="px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">Join</button>
                </form>
              </div>

              <div className="flex items-center gap-3">
                <Twitter size={18} />
                <Facebook size={18} />
                <Instagram size={18} />
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="container mx-auto px-4 py-10">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featured.map((f, i) => (
            <article key={f.id} className={`rounded-lg overflow-hidden shadow-sm ${i === 0 ? 'lg:col-span-2' : ''}`}>
              <img src={f.image || "https://via.placeholder.com/1200x600?text=Image"} alt="" className="w-full h-64 object-cover" />
              <div className="p-6 bg-white">
                <div className="text-xs text-slate-500">{f.category} • {new Date(f.date).toLocaleDateString()}</div>
                <h3 className="mt-2 text-2xl font-bold leading-tight">{f.title}</h3>
                <p className="mt-3 text-slate-600">{f.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm text-slate-500">By {f.author}</div>
                  <button onClick={() => openPost(f.id)} className="text-indigo-600 text-sm">Read More →</button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <section className="md:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {filteredPosts.map((post) => (
                <article key={post.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-transform hover:-translate-y-1">
                  <img src={post.image || "https://via.placeholder.com/800x400?text=Image"} alt="" className="w-full h-44 object-cover" />
                  <div className="p-4">
                    <div className="text-xs text-slate-500">{post.category} • {new Date(post.date).toLocaleDateString()}</div>
                    <h4 className="mt-2 font-semibold text-lg">{post.title}</h4>
                    <p className="mt-2 text-slate-600 text-sm">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-sm text-slate-500">By {post.author}</div>
                      <button onClick={() => openPost(post.id)} className="text-indigo-600 text-sm">Read More</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button className="px-5 py-2 border rounded-md">Load more</button>
            </div>
          </section>

          <aside className="md:col-span-1 space-y-6">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Search</h4>
              <input placeholder="Search posts" className="mt-3 w-full rounded-md border px-3 py-2 text-sm" />
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Categories</h4>
              <div className="mt-3 flex flex-col gap-2 text-sm">
                <button onClick={() => setSelectedCategory(null)} className={`text-left ${selectedCategory === null ? 'font-semibold' : 'text-slate-600'}`}>All</button>
                {categories.map((c) => (
                  <button key={c} onClick={() => setSelectedCategory(c)} className={`text-left ${selectedCategory === c ? 'font-semibold' : 'text-slate-600'}`}>{c}</button>
                ))}
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Subscribe</h4>
              <p className="text-sm text-slate-500">A short letter every month with the best posts.</p>
              {subscribed ? (
                <div className="mt-3 text-sm text-green-600">Subscribed — thank you!</div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                  <input name="email" type="email" required placeholder="you@domain.com" className="flex-1 rounded-md border px-3 py-2 text-sm" />
                  <button className="px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">Join</button>
                </form>
              )}
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Recent</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {recent.slice(0, 4).map((p) => (
                  <li key={p.id}>
                    <button onClick={() => openPost(p.id)} className="text-left hover:underline">{p.title}</button>
                    <div className="text-xs text-slate-500">{new Date(p.date).toLocaleDateString()}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Tags</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 bg-slate-100 rounded">{t}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-500">© {new Date().getFullYear()} BrightLens Blog</div>
          <div className="flex items-center gap-3">
            <a aria-label="twitter" href="#"><Twitter size={18} /></a>
            <a aria-label="facebook" href="#"><Facebook size={18} /></a>
            <a aria-label="instagram" href="#"><Instagram size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
