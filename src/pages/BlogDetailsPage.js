import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { useParams } from 'react-router-dom';
import { Container, Typography } from '@mui/material';

export default function BlogDetailsPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  const fetchBlog = async () => {
    const res = await API.get(`/blogs/${id}`);
    setBlog(res.data);
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  if (!blog) return <p>Loading...</p>;

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4 }}>{blog.title}</Typography>
      <Typography variant="subtitle1" sx={{ mb: 2 }}>By {blog.author?.name}</Typography>
      <Typography variant="body1">{blog.content}</Typography>
    </Container>
  );
}
