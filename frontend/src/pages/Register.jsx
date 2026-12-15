import { useState } from "react";
import axios from "axios";
import { useNavigate, Link} from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    skills: ""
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
      await axios.post(" http://localhost:5000/api/users/", {
  name: form.name,
  email: form.email,
  password: form.password,
  role: form.role,
  skills: form.skills ? form.skills.split(",") : []
});
    alert("Account Created Successfully")
      navigate("/login");
    } catch (err) {
      console.log(err);
      alert("Registration Failed ❌");
    }
  };

 return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

<div className="bg-white p-10 rounded-2xl shadow-xl w-[400px]">

<h1 className="text-3xl font-bold text-center mb-6">
Join CinemaCollab 🎬
</h1>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="text"
name="name"
placeholder="Full Name"
className="w-full border p-3 rounded-lg"
onChange={handleChange}
/>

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

<select
name="role"
className="w-full border p-3 rounded-lg"
onChange={handleChange}
>

<option>Select Role</option>
<option>Actor</option>
<option>Director</option>
<option>Editor</option>
<option>Writer</option>
<option>Cinematographer</option>

</select>

<input
type="text"
name="skills"
placeholder="Skills (comma separated)"
className="w-full border p-3 rounded-lg"
onChange={handleChange}
/>

<button
className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800"
>

Create Account

</button>

</form>

<p className="text-center mt-4 text-gray-600">

Already have account?

<Link to="/login" className="text-blue-500 ml-1">

Login

</Link>

</p>

</div>

</div>

);

};

export default Register;