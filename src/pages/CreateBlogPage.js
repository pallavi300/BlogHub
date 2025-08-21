import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function CreateBlogPage() {
  const [blog, setBlog] = useState({ title: '', content: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/blogs', blog);
      navigate('/');
    } catch (err) {
      alert('Failed to create blog');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={4}>
        <Typography variant="h5">Create Blog</Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth margin="normal" label="Title" name="title" onChange={handleChange} />
          <TextField
            fullWidth
            margin="normal"
            label="Content"
            name="content"
            multiline
            rows={6}
            onChange={handleChange}
          />
          <Button variant="contained" type="submit" sx={{ mt: 2 }}>
            Publish
          </Button>
        </form>
      </Box>
    </Container>
  );
}
