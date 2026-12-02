import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import registerSchema from "../../register/schemas/register-schema";
import Register from "../../register/Register";

const Login = () => {
  const [isSumbit,setIsSumbit] = useState(false);
  const {register,
        handleSubmit,
        formState:{errors}
      } = useForm({
        resolver : zodResolver(registerSchema)
      })

      const onSubmit = async(data)=>{
        setIsSumbit(true)

        console.log(data)
        
        await new Promise(resolve => setTimeout(resolve,5000))
        
        setIsSumbit(false)
      }

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan lengkapi form dibawah ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="floating-label flex flex-col">
              <span>Name</span>
              <input
                type="text"
                placeholder="Masukan Nama"
                className="input input-md"
                {...register('name')}
              />
              {
                errors.name && (<p className="text-rose-500">{
                  errors.name.message}</p>)
              }
            </label>
            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukan Password"
                className="input input-md"
                {...register('password')}
              />
              {
                errors.password && (<p className="text-rose-500">{
                  errors.password.message}</p>)
              }
            </label>
            <button type="submit" className="btn btn-primary" disabled={isSumbit}>{isSumbit ? <span className="loading loading-spinner loading-sm"></span> : "Login"}</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
