import { useState, useEffect } from "react";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const baseUrl = import.meta.env.VITE_API_URL; 
        const response = await fetch(`${baseUrl}/posts`);

        if (!response.ok) throw new Error("Veri çekilemedi");

        const data = await response.json();
        setPosts(data.posts);
      } catch (err) {
        setError("Bir hata oluştu: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>; 

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}> 
          {post.title}
        </li>
      ))}
    </ul>
  );
}

export default PostList;