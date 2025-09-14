import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Post } from "@/lib/schema";

export default function Gallery() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: async (): Promise<Post[]> => {
      const postsQuery = query(collection(db, "posts"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(postsQuery);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
    },
  });

  const nextImage = () => {
    if (posts.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % posts.length);
    }
  };

  const prevImage = () => {
    if (posts.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + posts.length) % posts.length);
    }
  };

  useEffect(() => {
    if (posts.length > 0) {
      const interval = setInterval(nextImage, 5000);
      return () => clearInterval(interval);
    }
  }, [posts.length]);

  if (isLoading) {
    return (
      <section id="gallery" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Recent Work</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Take a look at some of our recent projects and see the quality workmanship that sets us apart.
              </p>
            </div>
            <div className="animate-pulse">
              <div className="bg-muted rounded-xl h-96 mb-8"></div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-muted rounded-lg h-64"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (posts.length === 0) {
    return (
      <section id="gallery" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Recent Work</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Take a look at some of our recent projects and see the quality workmanship that sets us apart.
              </p>
            </div>
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No recent work to display. Check back soon for updates!</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Recent Work</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Take a look at some of our recent projects and see the quality workmanship that sets us apart.
            </p>
          </div>

          <div className="relative">
            {/* Featured Gallery Carousel */}
            <div className="overflow-hidden rounded-xl mb-8">
              <div className="relative">
                {posts[currentImageIndex]?.imageUrl ? (
                  <img 
                    src={posts[currentImageIndex].imageUrl} 
                    alt={posts[currentImageIndex].title}
                    className="w-full h-96 object-cover"
                    data-testid="carousel-featured-image"
                  />
                ) : (
                  <div className="w-full h-96 bg-muted flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <div className="text-6xl mb-4">🔧</div>
                      <p className="text-lg font-medium">No Image Available</p>
                      <p className="text-sm">{posts[currentImageIndex]?.title}</p>
                    </div>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                  <h3 className="text-xl font-semibold mb-2" data-testid="carousel-title">
                    {posts[currentImageIndex]?.title || "Featured Work"}
                  </h3>
                  <p className="text-gray-200" data-testid="carousel-description">
                    {posts[currentImageIndex]?.description || "Quality automotive service and repair"}
                  </p>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <button 
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
              data-testid="carousel-prev"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
              data-testid="carousel-next"
            >
              <ChevronRight />
            </button>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {posts.slice(0, 6).map((post, index) => (
              <div 
                key={post.id} 
                className="gallery-item bg-card rounded-lg overflow-hidden shadow-md cursor-pointer"
                onClick={() => setCurrentImageIndex(index)}
                data-testid={`gallery-item-${index}`}
              >
                {post.imageUrl ? (
                  <img 
                    src={post.imageUrl} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-muted flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <div className="text-4xl mb-2">🔧</div>
                      <p className="text-sm font-medium">No Image</p>
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <h4 className="font-semibold text-foreground mb-2" data-testid={`gallery-title-${index}`}>
                    {post.title}
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid={`gallery-description-${index}`}>
                    {post.description}
                  </p>
                  <span className="text-xs text-muted-foreground" data-testid={`gallery-date-${index}`}>
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
