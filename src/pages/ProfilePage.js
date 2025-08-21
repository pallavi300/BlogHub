import React, { useEffect, useState } from "react";
import axios from "axios";
import API from "../api/api";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  IconButton,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { Edit, Delete } from "@mui/icons-material";

export default function ProfilePage() {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const [myBlogs, setMyBlogs] = useState([]);
  const navigate = useNavigate();

  const fetchProfile = async () => {
    const res = await API.get("/users/me");
    setUser(res.data);
    const all = await API.get("/blogs");
    const filtered = all.data.filter((b) => b.author?._id === res.data.id);
    setMyBlogs(filtered);
  };

  const handleDelete = async (blogId) => {
    try {
      await axios.delete(`http://localhost:5000/api/blogs/${blogId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      // delete ke baad UI refresh karna hoga
      setMyBlogs(myBlogs.filter((b) => b._id !== blogId));
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <Container>
      <Typography variant="h5" sx={{ mt: 4 }}>
        My Profile
      </Typography>
      <Typography>Name: {user.name}</Typography>
      <Typography>Email: {user.email}</Typography>

      <Typography variant="h6" sx={{ mt: 4 }}>
        My Blogs
      </Typography>
      {myBlogs.map((blog) => (
        <Card key={blog._id} sx={{ mb: 2 }}>
          <CardContent
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <Typography variant="h6">{blog.title}</Typography>
            </div>
            <div>
              <Button onClick={() => navigate(`/blogs/${blog._id}`)}>
                View
              </Button>
              <IconButton
                onClick={() => navigate(`/edit-blog/${blog._id}`)}
                color="primary"
              >
                <Edit />
              </IconButton>
              <IconButton onClick={() => handleDelete(blog._id)} color="error">
                <Delete />
              </IconButton>
            </div>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
