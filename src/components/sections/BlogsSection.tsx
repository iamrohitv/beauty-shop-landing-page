import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/storeData';

export function BlogsSection() {
  return (
    <section id="blogs" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-medium text-[#4A4A4A]">News &amp; Blogs</p>
            <h2 className="mt-1.5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1B1B1B] sm:text-[34px]">
              Our Latest <span className="text-[#B88E4A]">News &amp; Blogs</span>
            </h2>
          </div>

          <a
            href="#blogs"
            className="rounded-full bg-[#1C3E22] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#142E19]"
          >
            View All Blogs
          </a>
        </div>

        {/* 3 Blog Cards */}
        <div
          data-reveal-group
          className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-3"
        >
          {BLOG_POSTS.map((post) => (
            <article key={post.id} data-reveal-item className="group flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F3F0EA]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />

                {/* Center diagonal arrow badge (visible on featured/hover) */}
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#B88E4A] text-white shadow-md transition-all duration-300 ${
                    post.featured
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100'
                  }`}
                >
                  <ArrowUpRight className="h-5 w-5" />
                </span>

                {/* Bottom-left Category Pill */}
                <span className="absolute bottom-3 left-3 rounded-lg bg-[#1C3E22] px-3 py-1 text-[11px] font-medium text-white">
                  {post.category}
                </span>
              </div>

              {/* Author + Date Meta */}
              <div className="mt-4 flex items-center gap-2 text-[12px] text-[#777777]">
                <span>{post.author}</span>
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#B88E4A]"
                  aria-hidden="true"
                />
                <span>{post.date}</span>
              </div>

              <h3 className="mt-2 text-[17px] font-bold leading-[1.38] text-[#1B1B1B] transition-colors group-hover:text-[#1C3E22]">
                <a href="#blogs" className="focus-visible:underline">
                  {post.title}
                </a>
              </h3>

              <a
                href="#blogs"
                className="mt-3 inline-block w-fit text-[13px] font-medium text-[#9A7234] underline decoration-[#B88E4A]/70 underline-offset-4 transition-colors hover:text-[#1C3E22]"
              >
                Read More
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
