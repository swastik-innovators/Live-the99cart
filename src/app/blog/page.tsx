import Link from "next/link";
import { ArrowRight, Search, Calendar, User } from "lucide-react";

export default function BlogPage() {
  const posts = Array(6).fill(null).map((_, i) => ({
    id: i,
    title: i % 2 === 0 ? "10 Next.js Performance Optimization Tips" : "How to Design High-Converting UI Kits",
    excerpt: "Learn the essential techniques to make your digital products load faster and provide a better user experience.",
    author: i % 2 === 0 ? "Alex Johnson" : "Sarah Smith",
    date: `Oct ${10 + i}, 2023`,
    category: i % 2 === 0 ? "Engineering" : "Design",
    image: `https://images.unsplash.com/photo-${1551288049 + i}-bebda4e38f71?q=80&w=600&auto=format&fit=crop`
  }));

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground mb-4">Resources & Blog</h1>
          <p className="text-xl text-muted max-w-2xl">Insights on design, development, and selling digital products.</p>
        </div>
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input 
            type="text" 
            placeholder="Search articles..." 
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-light-bg focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Featured Post */}
      <div className="mb-16 bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-colors group flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 relative aspect-video md:aspect-auto">
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop" alt="Featured" className="w-full h-full object-cover" />
        </div>
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="inline-flex px-3 py-1 rounded-full bg-light-bg border border-border text-xs font-bold mb-6 w-max">
            Featured
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
            The Ultimate Guide to Launching Your First Digital Product
          </h2>
          <p className="text-muted text-lg mb-8 line-clamp-3">
            A comprehensive, step-by-step framework covering everything from validating your idea to designing, building, and marketing your first UI kit or template successfully.
          </p>
          <div className="flex items-center gap-6 mt-auto">
            <div className="flex items-center gap-2 text-sm text-muted">
              <User className="w-4 h-4" /> Phoenix Coded
            </div>
            <div className="flex items-center gap-2 text-sm text-muted">
              <Calendar className="w-4 h-4" /> Oct 24, 2023
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div key={post.id} className="bg-background border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors group flex flex-col">
            <div className="relative aspect-video overflow-hidden bg-light-bg">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="text-xs font-bold text-primary mb-3 uppercase tracking-wider">{post.category}</div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-muted text-sm mb-6 line-clamp-2 flex-1">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                <span className="text-sm font-medium text-foreground">{post.author}</span>
                <span className="text-sm text-muted">{post.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
