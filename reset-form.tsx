"use client";
import {useState} from "react";
import {createClient} from "@/lib/supabase/client";
export default function ResetForm(){const [password,setPassword]=useState("");const [msg,setMsg]=useState("");async function save(e:React.FormEvent){e.preventDefault();const {error}=await createClient().auth.updateUser({password});setMsg(error?"เปลี่ยนรหัสผ่านไม่สำเร็จ":"เปลี่ยนรหัสผ่านสำเร็จ");}return <form onSubmit={save} className="mt-5 space-y-4"><label className="block text-sm">รหัสผ่านใหม่<input className="mt-2" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="w-full">บันทึกรหัสผ่าน</button>{msg&&<p className="text-sm text-zinc-300">{msg}</p>}</form>}
