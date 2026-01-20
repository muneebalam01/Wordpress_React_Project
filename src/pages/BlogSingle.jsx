import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../components/Footer/Footer";
export default function BlogSingle() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);

  const currentUrl = window.location.href;

  useEffect(() => {
    fetch(
      `https://sysinn.net/psykiater.no/wp-json/wp/v2/posts?slug=${slug}&_embed`
    )
      .then((res) => res.json())
      .then((data) => setPost(data[0]));

    fetch(
      `https://sysinn.net/psykiater.no/wp-json/wp/v2/posts?per_page=5&_embed`
    )
      .then((res) => res.json())
      .then((data) => setRecentPosts(data));
  }, [slug]);

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-500">
        Loading article...
      </div>
    );
  }

  const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const author = post._embedded?.author?.[0]?.name;
  const categories = post._embedded?.["wp:term"]?.[0] || [];

  return (
    <>
    <article className="bg-white">
      {/* HERO IMAGE */}
      {image && (
        <div className="relative h-[420px] w-full overflow-hidden">
          <img
            src={image}
            alt={post.title.rendered}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      {/* CONTENT + SIDEBAR */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* MAIN CONTENT */}
        <div className="lg:col-span-8">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <span
                key={cat.id}
                className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700"
              >
                {cat.name}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            className="text-3xl md:text-4xl font-bold leading-tight mb-4"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />

          {/* Meta */}
          <div className="text-sm text-gray-500 mb-8">
            {author && <>By <strong>{author}</strong></>} ·{" "}
            {new Date(post.date).toLocaleDateString()}
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content.rendered }}
          />

          {/* SHARE */}
          <div className="mt-12 border-t pt-6">
            <h4 className="text-sm font-semibold mb-3">Share this article</h4>
            <div className="flex gap-3">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-full bg-blue-600 text-white hover:bg-blue-700"
              >
                Facebook
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${currentUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-full bg-black text-white hover:bg-gray-800"
              >
                X
              </a>

              <a
                href={`https://pinterest.com/pin/create/button/?url=${currentUrl}&media=${image}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm rounded-full bg-red-600 text-white hover:bg-red-700"
              >
                Pinterest
              </a>

              <button
                onClick={() => navigator.clipboard.writeText(currentUrl)}
                className="px-4 py-2 text-sm rounded-full bg-gray-200 hover:bg-gray-300"
              >
                Instagram*
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              *Instagram does not support direct link sharing. Link copied instead.
            </p>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-8">
            
            {/* Recent Posts */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-sm font-semibold mb-4">Recent Posts</h3>
              <ul className="space-y-4">
                {recentPosts.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="block text-sm font-medium hover:underline"
                      dangerouslySetInnerHTML={{
                        __html: item.title.rendered,
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Back */}
            <Link
              to="/blog"
              className="block text-center text-sm font-medium px-6 py-3 rounded-full bg-black text-white hover:bg-gray-800"
            >
              ← Back to Blogs
            </Link>
          </div>
        </aside>
      </div>
    </article> 
   
   <Footer />
   </>
  );

}
