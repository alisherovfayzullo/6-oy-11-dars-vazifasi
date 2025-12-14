import { Icon } from "@iconify/react"
import { useRef, useState } from "react"
import useApi from "../../hooks/useApi";
import { toast } from "react-toastify";
import { Loading } from "../../components";
import { Link } from "react-router-dom";


function CreateUser() {

  const { error, loading, post } = useApi();

  const handleSubmit = async (e) => {
    e.preventDefault();


    const formData = new FormData(e.target)
    const newUser = Object.fromEntries(formData)

    await post(newUser);
    toast.success("Yangi foydalanuvchi qo`shildi!")
    
    e.target.reset();
  };

  if (loading) {
    return <Loading/>  
  }

  return (
    <div className="container flex flex-col items-center">
      <Link className="btn btn-primary text-white mb-8 self-start" to="/">
      <Icon icon="lets-icons:back" width="24" height="24" />  
      Back
      </Link>
        <h1 className="text-2xl text-center font-bold mb-6">
          Yangi foydalanuvchi yaratish
        </h1>
      
      <form onSubmit={handleSubmit} className="w-full max-w-[320px]">
      <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </g>
  </svg>
  <input
  className="w-full"
    type="text"
    required
    placeholder="Username"
    name="name"
    pattern="[A-Za-z][A-Za-z0-9\-]*"
    minLength="3"
    maxLength="30"
    
  />
</label>
<p className="validator-hint">
  Must be 3 to 30 characters
  <br />containing only letters, numbers or dash
</p>
<label className="input mb-8 validator">
<Icon icon="mingcute:birthday-2-line" width="24" height="24" />
  <input
  className="w-full"
    type="number"
    name="age"
    required
    placeholder="Age"
  />
</label>

<label className="input mb-8 validator">
<Icon icon="mi:email" width="24" height="24" />
  <input
  className="w-full"
    type="email"
    name="email"
    required
    placeholder="Email"
  />
</label>

      <button className="w-full btn btn-primary font-bold">Yaratish</button>
      </form>
    </div>
  )
}

export default CreateUser