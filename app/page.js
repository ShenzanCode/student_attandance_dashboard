"use client";
import { Button } from "@/components/ui/button";
import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  useEffect(()=>{
    redirect('/api/auth/login?post_login_redirect_url=/dashboard')
  },[])
  return (
    <>
     <h2>Welcome to Kinde</h2>
      <p>
        This is a demo application to show how to use Kinde with Next.js.
        <br />
        You can login using the buttons below.
      </p>
    </>
  );
}
