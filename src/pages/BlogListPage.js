import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { Container, Typography, Card, CardContent, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function BlogListPage() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    const res = await API.get('/blogs');
    setBlogs(res.data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4, mb: 2 }}>All Blogs</Typography>
      {blogs.map((blog) => (
        <Card key={blog._id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{blog.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {blog.content.substring(0, 100)}...
            </Typography>
            <Typography variant="caption">By {blog.author?.name}</Typography><br />
            <Button onClick={() => navigate(`/blogs/${blog._id}`)}>Read More</Button>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
