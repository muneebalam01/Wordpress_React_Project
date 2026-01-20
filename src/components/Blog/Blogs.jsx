import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const PER_PAGE = 12;

export default function Blogs() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchedPages = useRef(new Set());

  const fetchPosts = async (pageNumber) => {
    if (fetchedPages.current.has(pageNumber)) return;
    fetchedPages.current.add(pageNumber);

    setLoading(true);

    try {
      const res = await fetch(
        `https://sysinn.net/psykiater.no/wp-json/wp/v2/posts?per_page=${PER_PAGE}&page=${pageNumber}&_embed`
      );

      if (!res.ok) {
        setHasMore(false);
        return;
      }

      const data = await res.json();

      setPosts((prev) => [...prev, ...data]);

      if (data.length < PER_PAGE) {
        setHasMore(false);
      }
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(page);
  }, [page]);

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h3 className="text-lg font-semibold mb-6">Latest Blogs</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post) => {
            const image =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

            return (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition"
              >
                {image ? (
                  <img
                    src={image}
                    alt={post.title.rendered}
                    className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="h-44 bg-gray-200 animate-pulse" />
                )}

                <div className="p-4">
                  <h4
                    className="text-sm font-semibold leading-snug line-clamp-2"
                    dangerouslySetInnerHTML={{
                      __html: post.title.rendered,
                    }}
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center mb-10">
            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={loading}
              className="px-6 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
