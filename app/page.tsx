"use client";
import Image from "next/image";
import logoImg from "@/assets/images/logo_task.png";
import Footer from "@/components/Footer";
import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [secureCode, setSecureCode] = useState("");

  const handleAccessClick = () => {
    if (secureCode.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอก Secure Code",
        confirmButtonText: "ตกลง",
      });
      return;
    }

    if (secureCode.toLowerCase() === "iotsau2026") {
      router.push("/showalltask");
    } else {
      Swal.fire({
        icon: "error",
        title: "คำเตือน",
        text: "Secure Code ไม่ถูกต้อง กรุณาป้อนใหม่...",
        confirmButtonText: "ตกลง",
      });
    }
  };

  return (
    <div className="mt-10 border-2 border-gray-300 rounded-md shadow-md w-3/5 mx-auto flex flex-col items-center p-10">
      <Image src={logoImg} alt="logo" width={150} height={150} />

      <h1 className="text-3xl text-blue-700 font-bold mt-5">
        Manage Task App
      </h1>

      <input
        type="text"
        placeholder="Secure Code"
        className="mt-5 p-2 w-1/2 rounded-md border-2 border-gray-300"
        value={secureCode}
        onChange={(e) => setSecureCode(e.target.value)}
      />

      <button
        className="mt-5 p-2 rounded-md bg-blue-700 text-white hover:bg-blue-800"
        onClick={handleAccessClick}
      >
        เข้าใช้งาน
      </button>

      <Footer />
    </div>
  );
}
