import { useState, useEffect } from "react";
import PostList from "./PostList";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

function PostContainer() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));

        const response = await fetch("https://dummyjson.com/posts");
        const data = await response.json();

        setPosts(data.posts);
      } catch {
        setError("Bir hata oluştu");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return <PostList posts={posts} />;
}

export default PostContainer;
