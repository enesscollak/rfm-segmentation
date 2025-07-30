"use client";
import { useContext } from "react";
import axios from "axios";
import { RFMContext } from "@/context/RFMContext";

const SubmitButton = () => {
  const { selectedIds } = useContext(RFMContext);

  const handleSubmit = async () => {
    try {
      await axios.post("/api/selected-ids", { selectedIds });
      alert("Seçilen ID'ler gönderildi.");
    } catch (error) {
      console.error("Hata:", error);
      alert("Bir hata oluştu. Lütfen tekrar deneyin.");
    }
  };

  return (
    <button
      className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      onClick={handleSubmit}
    >
      Seçilenleri Gönder ({selectedIds.length})
    </button>
  );
};

export default SubmitButton;
