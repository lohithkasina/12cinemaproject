import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [showPassword,setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
    const res = await axios.post(" http://localhost:5000/api/users/login", {
  email:form.email,
  password:form.password
});

localStorage.setItem("user", JSON.stringify(res.data));

navigate("/dashboard");
    } catch (err) {
      alert("Login Failed");
    }
  };

  return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

<div className="bg-white p-10 rounded-2xl shadow-xl w-[400px]">

<h1 className="text-3xl font-bold text-center mb-6">

Welcome Back 🎬

</h1>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="email"
name="email"
placeholder="Email"
className="w-full border p-3 rounded-lg"
onChange={handleChange}
/>

<div className="relative">

<input
type={showPassword ? "text" : "password"}
name="password"
placeholder="Password"
className="w-full border p-3 rounded-lg"
onChange={handleChange}
/>

<span
className="absolute right-3 top-3 cursor-pointer"
onClick={()=>setShowPassword(!showPassword)}
>
👀
</span>

</div>

<button
className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800"
>

Login

</button>

</form>

<p className="text-center mt-4 text-gray-600">

Don't have account?

<Link to="/register" className="text-blue-500 ml-1">

Register

</Link>

</p>

</div>

</div>

);

};

export default Login;