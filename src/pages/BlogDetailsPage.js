import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Box,
  Divider,
  Avatar,
} from "@mui/material";

const BlogDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Get current user from localStorage
  let currentUserId = null;
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      const parsed = JSON.parse(storedUser);
      currentUserId = parsed.id; // backend sends "id"
    }
  } catch (e) {
    console.error("Invalid user in localStorage:", e);
    localStorage.removeItem("user");
  }

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/blogs/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error("Failed to fetch blog", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);



  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  if (!blog) {
    return (
      <Typography variant="h6" align="center" color="error" mt={4}>
        Blog not found
      </Typography>
    );
  }

  // ✅ Normalize IDs before comparison
  const blogAuthorId = blog?.author?._id ? String(blog.author._id) : null;
  const currentUserIdStr = currentUserId ? String(currentUserId) : null;
  const isAuthor = blogAuthorId === currentUserIdStr;

  return (
    <Box display="flex" justifyContent="center" mt={5}>
      <Card sx={{ maxWidth: 800, width: "100%", p: 3, boxShadow: 4 }}>
        <CardContent>
          {/* Blog Title */}
          <Typography variant="h4" gutterBottom fontWeight="bold">
            {blog.title}
          </Typography>

          {/* Blog Author */}
          <Box display="flex" alignItems="center" mb={2}>
            <Avatar sx={{ bgcolor: "primary.main", mr: 2 }}>
              {blog.author?.name?.[0]?.toUpperCase() || "A"}
            </Avatar>
            <Typography variant="subtitle1" color="text.secondary">
              By <strong>{blog.author?.name}</strong>
            </Typography>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Blog Content */}
          <Typography
            variant="body1"
            sx={{ whiteSpace: "pre-line", lineHeight: 1.7 }}
          >
            {blog.content}
          </Typography>

          <Divider sx={{ mt: 3, mb: 2 }} />

          {/* Warning if not Author */}
          {!isAuthor && (
            <Typography color="error" variant="body2" mb={2}>
              ⚠️ You are not the author of this blog. Edit/Delete not allowed.
            </Typography>
          )}

          {/* Action Buttons (Only for Author) */}
          {isAuthor && (
            <Box mt={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate(`/edit-blog/${id}`)}
                sx={{ mr: 2 }}
              >
                Edit
              </Button>
               <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/profile")}
            >
              Back
            </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default BlogDetailsPage;
