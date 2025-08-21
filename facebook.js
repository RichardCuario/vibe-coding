import React, { useMemo, useState } from "react";

// Mini Facebook-style UI — clean, responsive, no external data required
// TailwindCSS is available by default in this canvas. Just run/preview.
// Tip: You can tweak the color palette by adjusting Tailwind classes below.

const Avatar = ({ src, name, size = 40 }) => (
  <img
    src={src}
    alt={name}
    className="rounded-full object-cover ring-1 ring-black/5"
    style={{ width: size, height: size }}
  />
);

const Icon = ({ path, className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d={path} />
  </svg>
);

const icons = {
  home:
    "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z",
  video:
    "M15 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4l6 4V6l-6 4Z",
  shop:
    "M4 7h16l-1.6 8.4A3 3 0 0 1 15.46 18H8.54a3 3 0 0 1-2.94-2.6L4 7Zm3-4h10l1 3H6l1-3Z",
  groups:
    "M7 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm10 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM3 20a5 5 0 0 1 10 0v1H3v-1Zm12 1v-1a5 5 0 0 1 8-3.87V21h-8Z",
  bell:
    "M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Zm6-6V11a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2Z",
  search:
    "M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm9.71 14.29-3.4-3.4",
  like:
    "M14 9V5a3 3 0 0 0-3-3l-1 4-3 4v9h8l4-9V6h-3l-2 3Z",
  comment:
    "M21 15a4 4 0 0 1-4 4H9l-6 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z",
  share:
    "M14 9V5l7 7-7 7v-4H5V9h9Z",
  image:
    "M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14H4V5Zm3 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 7-4.5-6-3.5 4.5L8 12 5 16h13Z",
  smile:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm-5-8a5 5 0 0 0 10 0H7Z",
  dots:
    "M5 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm7 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm7 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z",
};

const demoUsers = [
  {
    id: 1,
    name: "Alex Reyes",
    avatar:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Sam Cruz",
    avatar:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Jin Park",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Mika Santos",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=120&auto=format&fit=crop",
  },
];

const demoStories = [
  {
    id: 1,
    name: "You",
    cover:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Alex",
    cover:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Sam",
    cover:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Jin",
    cover:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Mika",
    cover:
      "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f6?q=80&w=600&auto=format&fit=crop",
  },
];

const seedPosts = [
  {
    id: 101,
    author: demoUsers[0],
    time: "2h",
    text: "First prototype of our app is live! 🚀",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
    likes: 12,
    comments: 3,
    shares: 1,
  },
  {
    id: 102,
    author: demoUsers[1],
    time: "4h",
    text: "Coffee + code = perfect morning ☕💻",
    image: null,
    likes: 34,
    comments: 5,
    shares: 0,
  },
  {
    id: 103,
    author: demoUsers[2],
    time: "1d",
    text: "Sunset ride along the bay. 🌅",
    image:
      "https://images.unsplash.com/photo-1499696786230-29e428290f40?q=80&w=1200&auto=format&fit=crop",
    likes: 98,
    comments: 11,
    shares: 6,
  },
];

function TopNav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-black/5">
      <div className="mx-auto max-w-7xl px-3 sm:px-4">
        <div className="flex h-14 items-center gap-2 sm:gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white w-8 h-8 rounded-xl grid place-items-center font-bold shadow-sm">f</div>
            <span className="hidden sm:block font-semibold text-gray-800">MiniBook</span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-xl">
            <label className="relative block">
              <span className="absolute inset-y-0 left-2 grid place-items-center text-gray-400">
                <Icon path={icons.search} className="w-4 h-4" />
              </span>
              <input
                placeholder="Search MiniBook"
                className="w-full rounded-full bg-gray-100 pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white border border-transparent focus:border-blue-100"
              />
            </label>
          </div>

          {/* Main Tabs */}
          <nav className="hidden md:flex items-center gap-1 text-gray-500">
            {[
              { icon: icons.home, label: "Home" },
              { icon: icons.video, label: "Watch" },
              { icon: icons.shop, label: "Marketplace" },
              { icon: icons.groups, label: "Groups" },
            ].map((item) => (
              <button
                key={item.label}
                className="px-4 py-2 rounded-xl hover:bg-gray-100 aria-[current=true]:text-blue-600"
                aria-current={item.label === "Home"}
                title={item.label}
              >
                <Icon path={item.icon} className="w-6 h-6" />
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl hover:bg-gray-100"><Icon path={icons.bell} /></button>
            <button className="p-2 rounded-xl hover:bg-gray-100"><Icon path={icons.dots} /></button>
            <Avatar
              src={demoUsers[0].avatar}
              name={demoUsers[0].name}
              size={32}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function SidebarLeft() {
  const items = [
    { label: "Profile", icon: icons.home },
    { label: "Friends", icon: icons.groups },
    { label: "Watch", icon: icons.video },
    { label: "Marketplace", icon: icons.shop },
  ];
  return (
    <aside className="hidden lg:block w-72 shrink-0">
      <div className="sticky top-16 space-y-2">
        {items.map((it) => (
          <button
            key={it.label}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl hover:bg-gray-100 text-gray-700"
          >
            <div className="w-9 h-9 rounded-xl bg-gray-100 grid place-items-center">
              <Icon path={it.icon} className="w-5 h-5" />
            </div>
            <span className="font-medium">{it.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

function Stories() {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
      {demoStories.map((s, idx) => (
        <div
          key={s.id}
          className="relative min-w-[110px] h-44 rounded-2xl overflow-hidden shadow-sm hover:shadow transition-shadow"
        >
          <img src={s.cover} alt={s.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute top-2 left-2 ring-2 ring-white rounded-full overflow-hidden">
            <Avatar src={demoUsers[idx % demoUsers.length].avatar} name={s.name} size={32} />
          </div>
          <div className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium truncate">
            {s.name}
          </div>
        </div>
      ))}
    </div>
  );
}

function Composer({ onPost }) {
  const [text, setText] = useState("");
  const [imgUrl, setImgUrl] = useState("");

  const canPost = text.trim().length > 0 || imgUrl.trim().length > 0;

  return (
    <div className="rounded-2xl bg-white border border-black/5 shadow-sm p-3 sm:p-4">
      <div className="flex items-center gap-3">
        <Avatar src={demoUsers[0].avatar} name={demoUsers[0].name} />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?"
          className="flex-1 bg-gray-100/80 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/30"
        />
      </div>
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const url = prompt("Paste image URL (optional)", "");
              if (url) setImgUrl(url);
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-50 text-sm"
          >
            <Icon path={icons.image} /> Photo/Video
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-50 text-sm">
            <Icon path={icons.smile} /> Feeling
          </button>
        </div>
        <div className="sm:ml-auto flex gap-2">
          {imgUrl && (
            <span className="text-xs text-gray-500 truncate max-w-[12rem]">{imgUrl}</span>
          )}
          <button
            onClick={() => {
              if (!canPost) return;
              onPost({ text, image: imgUrl || null });
              setText("");
              setImgUrl("");
            }}
            disabled={!canPost}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium disabled:opacity-50 shadow-sm"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
}

function PostCard({ post, onToggleLike }) {
  return (
    <article className="rounded-2xl bg-white border border-black/5 shadow-sm overflow-hidden">
      <header className="p-3 sm:p-4 flex items-center gap-3">
        <Avatar src={post.author.avatar} name={post.author.name} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-gray-900 truncate">{post.author.name}</span>
            <span className="text-gray-400">· {post.time}</span>
          </div>
          <div className="text-xs text-gray-500 truncate">Public</div>
        </div>
        <button className="p-2 rounded-xl hover:bg-gray-50 text-gray-500">
          <Icon path={icons.dots} />
        </button>
      </header>
      {post.text && (
        <div className="px-3 sm:px-4 pb-3 text-[15px] leading-6 text-gray-800">{post.text}</div>
      )}
      {post.image && (
        <div className="bg-gray-50">
          <img src={post.image} alt="post" className="w-full max-h-[520px] object-cover" />
        </div>
      )}
      <footer className="p-3 sm:p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-4">
            <span>{post.likes} likes</span>
            <span>{post.comments} comments</span>
          </div>
          <div>{post.shares} shares</div>
        </div>
        <div className="mt-2 grid grid-cols-3 divide-x rounded-xl overflow-hidden border border-black/5">
          <button
            onClick={() => onToggleLike(post.id)}
            className="py-2.5 text-sm hover:bg-gray-50"
          >
            Like
          </button>
          <button className="py-2.5 text-sm hover:bg-gray-50">Comment</button>
          <button className="py-2.5 text-sm hover:bg-gray-50">Share</button>
        </div>
      </footer>
    </article>
  );
}

function RightRail() {
  return (
    <aside className="hidden xl:block w-80 shrink-0">
      <div className="sticky top-16 space-y-4">
        <div className="rounded-2xl bg-white border border-black/5 shadow-sm p-3">
          <div className="font-semibold mb-2">Birthdays</div>
          <p className="text-sm text-gray-600">No birthdays today 🎂</p>
        </div>
        <div className="rounded-2xl bg-white border border-black/5 shadow-sm p-3">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Contacts</div>
            <button className="p-1.5 rounded-lg hover:bg-gray-50"><Icon path={icons.search} /></button>
          </div>
          <ul className="mt-2 space-y-2">
            {demoUsers.map((u) => (
              <li key={u.id} className="flex items-center gap-3">
                <span className="relative">
                  <Avatar src={u.avatar} name={u.name} />
                  <span className="absolute bottom-0 right-0 block w-3 h-3 bg-green-500 rounded-full ring-2 ring-white" />
                </span>
                <span className="text-sm text-gray-800">{u.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

function Feed() {
  const [posts, setPosts] = useState(seedPosts);
  const [filter, setFilter] = useState("Top");

  const ordered = useMemo(() => {
    const copy = [...posts];
    if (filter === "Recent") return copy.reverse();
    // Top (default): simple likes-desc sort
    return copy.sort((a, b) => b.likes - a.likes);
  }, [posts, filter]);

  const addPost = ({ text, image }) => {
    const newPost = {
      id: Math.random(),
      author: demoUsers[0],
      time: "Just now",
      text,
      image,
      likes: 0,
      comments: 0,
      shares: 0,
    };
    setPosts((p) => [newPost, ...p]);
  };

  const toggleLike = (id) => {
    setPosts((p) =>
      p.map((post) =>
        post.id === id ? { ...post, likes: post.likes ^ 1 ? post.likes + 1 : post.likes - 1 } : post
      )
    );
  };

  return (
    <main className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5">
      <Stories />
      <Composer onPost={addPost} />

      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="font-medium">Posts</div>
        <div className="flex items-center gap-2">
          <label className="text-xs">Sort</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-black/10 px-2 py-1 bg-white"
          >
            <option>Top</option>
            <option>Recent</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {ordered.map((post) => (
          <PostCard key={post.id} post={post} onToggleLike={toggleLike} />
        ))}
      </div>
    </main>
  );
}

export default function MiniFacebook() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      <TopNav />

      <div className="mx-auto max-w-7xl px-3 sm:px-4 pt-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[18rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)_20rem] gap-4">
          <SidebarLeft />
          <Feed />
          <RightRail />
        </div>
      </div>

      <footer className="border-t border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 py-6 text-xs text-gray-500 flex flex-wrap items-center gap-3 justify-between">
          <div>MiniBook · A simple Facebook-style UI demo</div>
          <div className="flex gap-4">
            <a className="hover:text-gray-700" href="#">Privacy</a>
            <a className="hover:text-gray-700" href="#">Terms</a>
            <a className="hover:text-gray-700" href="#">About</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Utility: hide horizontal scrollbar on Stories
const style = document.createElement('style');
style.innerHTML = `.no-scrollbar{ scrollbar-width: none; } .no-scrollbar::-webkit-scrollbar{ display: none; }`;
document.head.appendChild(style);
