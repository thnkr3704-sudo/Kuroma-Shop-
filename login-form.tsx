"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function LoginForm(){
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");const {error}=await createClient().auth.signInWithPassword({email,password});if(error){setError("เข้าสู่ระบบไม่สำเร็จ กรุณาตรวจสอบข้อมูล");setBusy(false);return;}window.location.href="/profile";}
 return <form onSubmit={submit} className="mt-6 space-y-4"><div><label className="mb-2 block text-sm">อีเมล</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></div><div><label className="mb-2 block text-sm">รหัสผ่าน</label><input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></div>{error&&<p className="text-sm text-red-400">{error}</p>}<button disabled={busy} className="w-full">{busy?"กำลังเข้าสู่ระบบ...":"เข้าสู่ระบบ"}</button></form>
}
