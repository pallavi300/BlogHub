import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  Card,
  CardContent,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

export default function EditBlogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState({ title: "", content: "" });

  const fetchBlog = async () => {
    const res = await API.get(`/blogs/${id}`);
    setBlog({ title: res.data.title, content: res.data.content });
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/blogs/${id}`, blog, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      navigate(`/profile`);
    } catch (err) {
      alert("Unauthorized or failed to update");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <Card sx={{ width: "100%", p: 3, boxShadow: 3, borderRadius: 3 }}>
          <CardContent>
            <Typography
              variant="h5"
              gutterBottom
              align="center"
              sx={{ fontWeight: "bold", mb: 2 }}
            >
              ✏️ Edit Blog
            </Typography>

            <form onSubmit={handleUpdate}>
              <TextField
                fullWidth
                margin="normal"
                label="Blog Title"
                name="title"
                value={blog.title}
                onChange={handleChange}
                variant="outlined"
              />
              <TextField
                fullWidth
                margin="normal"
                label="Blog Content"
                name="content"
                value={blog.content}
                multiline
                rows={6}
                onChange={handleChange}
                variant="outlined"
              />

              <Box display="flex" justifyContent="center" mt={3}>
                <Button
                  variant="contained"
                  type="submit"
                  sx={{ px: 4, borderRadius: 2 }}
                >
                  Update Blog
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
