import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom';
import ContactPage from './pages/ContactPage';
import { FiMenu, FiSearch, FiX } from 'react-icons/fi';

const API_BASE = import.meta.env.VITE_BLOG_API_BASE_URL || '/api';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'News', href: '/news' },
  { label: 'Guides', href: '/guides' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const categories = [
  { label: 'Electric Cars', slug: 'electric-cars' },
  { label: 'SUVs', slug: 'suvs' },
  { label: 'Sedans', slug: 'sedans' },
  { label: 'Supercars', slug: 'supercars' },
  { label: 'Car Maintenance', slug: 'car-maintenance' },
];

const normalizePosts = (data) => {
  if (Array.isArray(data)) return data;
  if (data?.posts && Array.isArray(data.posts)) return data.posts;
  return [];
};

const fetchJson = async (url, signal) => {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
};

const getPostImage = (post) =>
  post?.featuredImage || post?.image || post?.thumbnail || post?.coverImage || '';

const getPostExcerpt = (post) => post?.excerpt || post?.summary || post?.description || '';

const parseDate = (post) => {
  const dateValue = post?.publishedAt || post?.published_at || post?.date || post?.createdAt;
  const parsed = dateValue ? new Date(dateValue) : null;
  return parsed && !Number.isNaN(parsed.valueOf()) ? parsed : null;
};

const formatDate = (date) =>
  date
    ? date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Unknown date';

const deriveTags = (posts) => {
  const tags = new Set();
  posts.forEach((post) => {
    if (Array.isArray(post?.tags)) {
      post.tags.forEach((tag) => tags.add(tag));
    }
  });
  return Array.from(tags).slice(0, 12);
};

const deriveLatest = (posts) =>
  [...posts]
    .sort((a, b) => {
      const dateA = parseDate(a)?.valueOf() || 0;
      const dateB = parseDate(b)?.valueOf() || 0;
      return dateB - dateA;
    })
    .slice(0, 6);

const derivePopular = (posts) =>
  [...posts]
    .sort((a, b) => (b?.views || 0) - (a?.views || 0))
    .slice(0, 5);

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sand-200-60 bg-sand-50-90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-carbon text-sand-50 font-bold">CB</span>
          <div>
            <p className="text-lg font-semibold tracking-tight text-carbon">Car Blog</p>
            <p className="text-xs uppercase tracking-[0.25em] text-carbon-60">Driven stories</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-carbon-80 lg:flex">
          {navItems.map((item) => (
            <Link key={item.label} to={item.href} className="transition hover:text-carbon">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-2 rounded-full border border-sand-300 bg-white px-3 py-2 text-sm text-carbon-70">
            <FiSearch className="text-carbon-60" />
            <input
              type="search"
              placeholder="Search articles"
              className="w-40 bg-transparent outline-none"
            />
          </div>
        </div>

        <button
          className="flex items-center justify-center rounded-full border border-sand-300 bg-white p-2 text-carbon-80 lg:hidden"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-sand-200-70 bg-sand-50 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium text-carbon-80">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="transition hover:text-carbon"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 rounded-full border border-sand-300 bg-white px-3 py-2 text-sm text-carbon-70">
              <FiSearch className="text-carbon-60" />
              <input
                type="search"
                placeholder="Search articles"
                className="w-full bg-transparent outline-none"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero({ post }) {
  if (!post) return null;

  const image = getPostImage(post);
  const excerpt = getPostExcerpt(post).slice(0, 190);

  return (
    <section className="fade-up mx-auto grid w-full max-w-6xl gap-8 px-6 pb-10 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-carbon-60">Featured</p>
        <h1 className="text-4xl font-semibold text-carbon md:text-5xl">{post?.title || 'Featured story'}</h1>
        <p className="text-base text-carbon-70 md:text-lg">
          {excerpt || 'Discover the latest insight from the world of performance, design, and innovation.'}
        </p>
        <Link
          to={post?.slug ? `/posts/${post.slug}` : '/'}
          className="inline-flex items-center gap-2 rounded-full bg-carbon px-5 py-3 text-sm font-semibold text-sand-50 transition hover:-translate-y-0.5 hover:opacity-90"
        >
          Read More
        </Link>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-sand-200 bg-sand-100">
        {image ? (
          <img src={image} alt={post?.title || 'Featured'} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div
            className="flex h-72 items-center justify-center text-carbon-60"
            style={{ background: 'linear-gradient(135deg, #f0e2d1, #f7efe6)' }}
          >
            <span className="text-sm uppercase tracking-[0.4em]">No image</span>
          </div>
        )}
        <div className="absolute bottom-4 left-4 rounded-full bg-sand-50-90 px-4 py-2 text-xs font-semibold text-carbon">
          {post?.category || 'Editorial'}
        </div>
      </div>
    </section>
  );
}

function PostCard({ post }) {
  const image = getPostImage(post);
  const excerpt = getPostExcerpt(post).slice(0, 120);
  const published = parseDate(post);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-soft transition hover:-translate-y-1">
      {image ? (
        <img src={image} alt={post?.title || 'Post'} className="h-44 w-full object-cover" loading="lazy" />
      ) : (
        <div
          className="flex h-44 items-center justify-center text-xs uppercase tracking-[0.3em] text-carbon-60"
          style={{ background: 'linear-gradient(135deg, #f0e2d1, #f7efe6)' }}
        >
          No image
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-4">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-carbon-60">
          <span>{post?.category || 'General'}</span>
          <span>{formatDate(published)}</span>
        </div>
        <h2 className="text-xl font-semibold text-carbon">{post?.title || 'Untitled post'}</h2>
        <p className="text-sm text-carbon-70">{excerpt || 'No summary available for this post yet.'}</p>
        <Link
          to={post?.slug ? `/posts/${post.slug}` : '/'}
          className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-carbon transition group-hover:translate-x-1"
        >
          Read More
        </Link>
      </div>
    </article>
  );
}

function LatestPosts({ posts }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-12">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-carbon">Latest Posts</h2>
        <Link to="/news" className="text-sm font-semibold text-carbon-70 transition hover:text-carbon">
          View all
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post?.id || post?.slug || post?.title} post={post} />
        ))}
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-12">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-carbon">Browse by Category</h2>
        <p className="text-sm text-carbon-60">Handpicked themes for every driver.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={`/category/${category.slug}`}
            className="flex items-center justify-between rounded-2xl border border-sand-200 bg-sand-50 px-5 py-4 text-base font-semibold text-carbon transition hover:-translate-y-1"
          >
            <span>{category.label}</span>
            <span className="text-xs uppercase tracking-[0.3em] text-carbon-50">Explore</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Sidebar({ popularPosts, tags }) {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:gap-8">
      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-soft">
        <h3 className="mb-4 text-lg font-semibold text-carbon">Popular Posts</h3>
        <div className="space-y-4">
          {popularPosts.map((post) => (
            <Link
              key={post?.id || post?.slug || post?.title}
              to={post?.slug ? `/posts/${post.slug}` : '/'}
              className="group flex flex-col gap-2"
            >
              <span className="text-sm font-semibold text-carbon transition group-hover:text-carbon-80">
                {post?.title || 'Untitled post'}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-carbon-50">
                {post?.category || 'General'}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-sand-200 bg-carbon px-5 py-6 text-sand-50">
        <h3 className="text-lg font-semibold">Newsletter</h3>
        <p className="mt-2 text-sm text-sand-100-80">Get weekly updates on the best drives and reviews.</p>
        <form className="mt-4 flex flex-col gap-3">
          <input
            type="email"
            placeholder="Your email"
            className="newsletter-input rounded-full border border-sand-100-30 bg-transparent px-4 py-2 text-sm text-sand-50 outline-none"
          />
          <button type="submit" className="rounded-full bg-sand-50 px-4 py-2 text-sm font-semibold text-carbon">
            Subscribe
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-soft">
        <h3 className="mb-4 text-lg font-semibold text-carbon">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {tags.length === 0 ? (
            <span className="text-sm text-carbon-60">No tags available.</span>
          ) : (
            tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-sand-200 bg-sand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-carbon-60"
              >
                {tag}
              </span>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}

function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-sand-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-carbon">Car Blog</p>
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-60">Drive culture</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-carbon-70">
          <Link to="/privacy" className="transition hover:text-carbon">
            Privacy Policy
          </Link>
          <Link to="/terms" className="transition hover:text-carbon">
            Terms & Conditions
          </Link>
        </div>
        <div className="flex items-center gap-3 text-sm text-carbon-70">
          <a href="https://twitter.com" className="transition hover:text-carbon" rel="noreferrer" target="_blank">
            Twitter
          </a>
          <a href="https://instagram.com" className="transition hover:text-carbon" rel="noreferrer" target="_blank">
            Instagram
          </a>
          <a href="https://youtube.com" className="transition hover:text-carbon" rel="noreferrer" target="_blank">
            YouTube
          </a>
        </div>
        <p className="text-xs text-carbon-50">© {new Date().getFullYear()} Car Blog. All rights reserved.</p>
      </div>
    </footer>
  );
}

function HomePage() {
  const [featuredPost, setFeaturedPost] = useState(null);
  const [latestPosts, setLatestPosts] = useState([]);
  const [popularPosts, setPopularPosts] = useState([]);
  const [tags, setTags] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const loadPosts = async () => {
      setStatus('loading');
      setErrorMessage('');

      try {
        const allData = await fetchJson(`${API_BASE}/posts`, controller.signal);
        const allPosts = normalizePosts(allData);
        if (allPosts.length === 0) {
          throw new Error('No posts returned from API');
        }

        const fallbackFeatured = allPosts.find((post) => post?.featured) || allPosts[0];
        const fallbackLatest = deriveLatest(allPosts);
        const fallbackPopular = derivePopular(allPosts);
        const fallbackTags = deriveTags(allPosts);

        setFeaturedPost(fallbackFeatured);
        setLatestPosts(fallbackLatest);
        setPopularPosts(fallbackPopular);
        setTags(fallbackTags);
        setStatus('success');

        const [featuredRes, latestRes, popularRes, tagsRes] = await Promise.allSettled([
          fetchJson(`${API_BASE}/posts?featured=true&limit=1`, controller.signal),
          fetchJson(`${API_BASE}/posts?sort=date_desc&limit=6`, controller.signal),
          fetchJson(`${API_BASE}/posts?sort=views_desc&limit=5`, controller.signal),
          fetchJson(`${API_BASE}/tags`, controller.signal),
        ]);

        if (featuredRes.status === 'fulfilled') {
          const featuredList = normalizePosts(featuredRes.value);
          if (featuredList[0]) setFeaturedPost(featuredList[0]);
        }
        if (latestRes.status === 'fulfilled') {
          const latestList = normalizePosts(latestRes.value);
          if (latestList.length) setLatestPosts(latestList);
        }
        if (popularRes.status === 'fulfilled') {
          const popularList = normalizePosts(popularRes.value);
          if (popularList.length) setPopularPosts(popularList);
        }
        if (tagsRes.status === 'fulfilled') {
          const tagsList = Array.isArray(tagsRes.value) ? tagsRes.value : tagsRes.value?.tags;
          if (Array.isArray(tagsList) && tagsList.length) setTags(tagsList.slice(0, 12));
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        setStatus('error');
        setErrorMessage('Unable to load blog content. Please try again shortly.');
      }
    };

    loadPosts();

    return () => controller.abort();
  }, []);

  const isLoading = status === 'loading';
  const isError = status === 'error';

  return (
    <main className="min-h-screen bg-sand-100">
      <Header />
      {isLoading && (
        <section className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="animate-pulse rounded-3xl border border-sand-200 bg-white p-10 text-carbon-60">
            Loading the latest stories...
          </div>
        </section>
      )}
      {isError && (
        <section className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="rounded-3xl border border-red-200 bg-red-50 p-10 text-red-700">
            {errorMessage}
          </div>
        </section>
      )}
      {!isLoading && !isError && (
        <>
          <Hero post={featuredPost} />

          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 pb-12 lg:grid-cols-[2.2fr_1fr]">
            <div className="space-y-12">
              <LatestPosts posts={latestPosts} />
              <CategoriesSection />
            </div>
            <Sidebar popularPosts={popularPosts} tags={tags} />
          </div>
        </>
      )}
      <Footer />
    </main>
  );
}

function CategoryPage() {
  const { slug } = useParams();
  return (
    <div className="min-h-screen bg-sand-100">
      <Header />
      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-carbon">Category: {slug?.replace(/-/g, ' ')}</h1>
        <p className="mt-3 text-carbon-70">Category views are coming soon.</p>
      </section>
      <Footer />
    </div>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div className="min-h-screen bg-sand-100">
      <Header />
      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-carbon">{title}</h1>
        <p className="mt-3 text-carbon-70">This section is being tuned. Check back soon.</p>
      </section>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/reviews" element={<PlaceholderPage title="Reviews" />} />
        <Route path="/news" element={<PlaceholderPage title="News" />} />
        <Route path="/guides" element={<PlaceholderPage title="Guides" />} />
        <Route path="/about" element={<PlaceholderPage title="About" />} />
        <Route path="/contact" element={<div className="min-h-screen bg-sand-100"><Header /><div className="mx-auto w-full max-w-6xl px-6 py-12"><ContactPage /></div><Footer /></div>} />
        <Route path="/privacy" element={<PlaceholderPage title="Privacy Policy" />} />
        <Route path="/terms" element={<PlaceholderPage title="Terms & Conditions" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
