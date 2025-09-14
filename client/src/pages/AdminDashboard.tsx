import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthState } from "react-firebase-hooks/auth";
import { signOut } from "firebase/auth";
import { collection, addDoc, getDocs, deleteDoc, doc, orderBy, query } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { auth, db, storage } from "@/lib/firebase";
import { insertPostSchema, type InsertPost, type Post, type ContactInquiry } from "@/lib/schema";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Trash2, Upload, LogOut, Plus, Car } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function AdminDashboard() {
  const [user, loading] = useAuthState(auth);
  const [, setLocation] = useLocation();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertPost>({
    resolver: zodResolver(insertPostSchema),
    defaultValues: {
      title: "",
      description: "",
      imageUrl: undefined,
    },
  });

  useEffect(() => {
    if (!user && !loading) {
      setLocation("/admin");
    }
  }, [user, loading, setLocation]);

  // Fetch posts
  const { data: posts = [], isLoading: postsLoading } = useQuery({
    queryKey: ["admin", "posts"],
    queryFn: async (): Promise<Post[]> => {
      const postsQuery = query(collection(db, "posts"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(postsQuery);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
    },
    enabled: !!user,
  });

  // Fetch contact inquiries
  const { data: inquiries = [], isLoading: inquiriesLoading } = useQuery({
    queryKey: ["admin", "inquiries"],
    queryFn: async (): Promise<ContactInquiry[]> => {
      const inquiriesQuery = query(collection(db, "contactInquiries"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(inquiriesQuery);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContactInquiry));
    },
    enabled: !!user,
  });

  // Create post mutation
  const createPostMutation = useMutation({
    mutationFn: async (data: InsertPost) => {
      await addDoc(collection(db, "posts"), {
        ...data,
        createdAt: new Date(),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "posts"] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast({
        title: "Post created!",
        description: "Your post has been published successfully.",
      });
      form.reset();
    },
    onError: (error) => {
      console.error("Error creating post:", error);
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete post mutation
  const deletePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      await deleteDoc(doc(db, "posts", postId));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "posts"] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast({
        title: "Post deleted",
        description: "The post has been removed successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleImageUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const imageRef = ref(storage, `posts/${Date.now()}-${file.name}`);
      const snapshot = await uploadBytes(imageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      form.setValue("imageUrl", downloadURL);
      toast({
        title: "Image uploaded!",
        description: "Your image has been uploaded successfully.",
      });
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const onSubmit = (data: InsertPost) => {
    console.log("Form submitted with data:", data);
    // Clean up empty imageUrl and remove undefined values
    const cleanedData = {
      title: data.title,
      description: data.description,
      ...(data.imageUrl && data.imageUrl.trim() !== "" && { imageUrl: data.imageUrl })
    };
    createPostMutation.mutate(cleanedData);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setLocation("/admin");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Car className="text-primary text-2xl" />
              <div>
                <h1 className="text-xl font-bold text-primary">J&L Auto Admin</h1>
                <p className="text-xs text-muted-foreground">Content Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Welcome, {user.email}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSignOut}
                data-testid="button-sign-out"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="posts" data-testid="tab-posts">Posts</TabsTrigger>
            <TabsTrigger value="inquiries" data-testid="tab-inquiries">Contact Inquiries</TabsTrigger>
          </TabsList>

          {/* Posts Tab */}
          <TabsContent value="posts" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Create Post Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Plus className="h-5 w-5 mr-2" />
                    Create New Post
                  </CardTitle>
                  <CardDescription>
                    Add a new post to showcase your recent work
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      {/* Debug: Show form state */}
                      <div className="text-xs text-muted-foreground">
                        Form valid: {form.formState.isValid ? "Yes" : "No"} | 
                        Errors: {Object.keys(form.formState.errors).length}
                      </div>
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Title</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Engine Rebuild - 2019 Ford F-150" 
                                {...field}
                                data-testid="input-post-title"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Describe the work performed..."
                                className="h-24"
                                {...field}
                                data-testid="textarea-post-description"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Image (Optional)</label>
                        <div className="flex items-center space-x-2">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleImageUpload(file);
                            }}
                            className="hidden"
                            data-testid="input-image-upload"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            data-testid="button-upload-image"
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            {isUploading ? "Uploading..." : "Upload Image"}
                          </Button>
                        </div>
                        {form.watch("imageUrl") && (
                          <div className="mt-2">
                            <img 
                              src={form.watch("imageUrl")} 
                              alt="Preview"
                              className="w-32 h-24 object-cover rounded border"
                              data-testid="img-preview"
                            />
                          </div>
                        )}
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full"
                        disabled={createPostMutation.isPending || isUploading}
                        data-testid="button-create-post"
                      >
                        {createPostMutation.isPending ? "Creating..." : "Create Post"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              {/* Posts List */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Posts</CardTitle>
                  <CardDescription>
                    Manage your published posts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {postsLoading ? (
                    <div className="space-y-4">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="animate-pulse">
                          <div className="bg-muted h-20 rounded"></div>
                        </div>
                      ))}
                    </div>
                  ) : posts.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No posts yet. Create your first post to get started!
                    </p>
                  ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {posts.map((post) => (
                        <div 
                          key={post.id} 
                          className="flex items-start space-x-3 p-3 border rounded-lg"
                          data-testid={`post-item-${post.id}`}
                        >
                          <img 
                            src={post.imageUrl} 
                            alt={post.title}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm truncate" data-testid={`post-title-${post.id}`}>
                              {post.title}
                            </h4>
                            <p className="text-xs text-muted-foreground truncate">
                              {post.description}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(post.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deletePostMutation.mutate(post.id)}
                            disabled={deletePostMutation.isPending}
                            data-testid={`button-delete-${post.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Inquiries Tab */}
          <TabsContent value="inquiries">
            <Card>
              <CardHeader>
                <CardTitle>Contact Inquiries</CardTitle>
                <CardDescription>
                  Customer inquiries from the contact form
                </CardDescription>
              </CardHeader>
              <CardContent>
                {inquiriesLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="bg-muted h-32 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : inquiries.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No inquiries yet. Customer messages will appear here.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {inquiries.map((inquiry) => (
                      <Card key={inquiry.id} data-testid={`inquiry-${inquiry.id}`}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-medium" data-testid={`inquiry-name-${inquiry.id}`}>
                                {inquiry.firstName} {inquiry.lastName}
                              </h4>
                              <p className="text-sm text-muted-foreground" data-testid={`inquiry-email-${inquiry.id}`}>
                                {inquiry.email} • {inquiry.phone}
                              </p>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline" data-testid={`inquiry-service-${inquiry.id}`}>
                                {inquiry.serviceNeeded}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(inquiry.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <p className="text-sm" data-testid={`inquiry-message-${inquiry.id}`}>
                            {inquiry.message}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
