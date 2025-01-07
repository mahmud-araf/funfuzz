"use client";

import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AR_Animal } from "@/types/AR_Type";
import useAR from "@/hooks/useAR";
import ARAnimalTable from "./ARAnimalTable";
import AddARAnimal from "./AddARAnimal";
import EditARAnimal from "./EditARAnimal";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaPlus } from "react-icons/fa";
import { sriracha } from "@/lib/font";
import { FiSearch } from "react-icons/fi";

export default function ARAnimalManagement() {
  const [animals, setAnimals] = useState<AR_Animal[]>([]);
  const [filteredAnimals, setFilteredAnimals] = useState<AR_Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editAnimal, setEditAnimal] = useState<AR_Animal | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { getArAnimals } = useAR();

  const fetchAnimals = async () => {
    try {
      setLoading(true);
      const data = await getArAnimals();
      if (Array.isArray(data)) {
        setAnimals(data);
        setFilteredAnimals(data);
      } else {
        setAnimals([]);
        setFilteredAnimals([]);
        toast.info(data.message);
      }
    } catch (error) {
      toast.error("Failed to fetch AR animals");
      setAnimals([]);
      setFilteredAnimals([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnimals();
  }, []);

  useEffect(() => {
    const filtered = animals.filter(animal => 
      animal.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredAnimals(filtered);
  }, [searchQuery, animals]);

  const handleAddSuccess = () => {
    setShowAddForm(false);
    fetchAnimals();
  };

  const handleEditSuccess = () => {
    setEditAnimal(null);
    fetchAnimals();
  };

  return (
    <div className="w-full min-h-screen flex flex-col p-1 md:p-5 bg-[var(--third-bg)] rounded-lg shadow-lg">
      <div className="bg-white p-4 md:p-8 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-all duration-300">
        <h2 className={`${sriracha.className} text-xl md:text-3xl font-bold mb-4 md:mb-6 text-[var(--sec-bg)] border-b-2 border-[var(--button-2)] pb-2`}>
          AR Animal Management
        </h2>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 md:gap-4 mb-4 md:mb-8">
          <div className="relative w-full sm:w-[300px] transform hover:scale-[1.02] transition-all duration-300">
            <input
              type="text"
              placeholder="Search animals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 md:px-4 py-2 md:py-3 pl-8 md:pl-10 text-sm md:text-base rounded-xl border-2 border-[var(--sec-bg)] focus:ring-2 focus:ring-[var(--button-2)] outline-none"
            />
            <FiSearch className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 md:h-5 md:w-5" />
          </div>
          <Button
            onClick={() => setShowAddForm(true)}
            className="border-2 border-blue-500 text-blue-500 font-bold bg-transparent hover:bg-transparent hover:text-blue-500 text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
          >
            <FaPlus className="mr-2 h-4 w-4" />
            Add New Animal
          </Button>
        </div>

        {showAddForm && (
          <div className="bg-gray-50 rounded-xl p-3 md:p-6 mb-4 md:mb-8 transform hover:scale-[1.01] transition-all duration-300">
            <h3 className={`${sriracha.className} text-lg md:text-xl font-bold mb-4 md:mb-6 text-[var(--sec-bg)]`}>Add New AR Animal</h3>
            <AddARAnimal
              onSuccess={handleAddSuccess}
              onCancel={() => setShowAddForm(false)}
            />
          </div>
        )}

        {editAnimal && (
          <div className="bg-gray-50 rounded-xl p-3 md:p-6 mb-4 md:mb-8 transform hover:scale-[1.01] transition-all duration-300">
            <h3 className={`${sriracha.className} text-lg md:text-xl font-bold mb-4 md:mb-6 text-[var(--sec-bg)]`}>Edit AR Animal</h3>
            <EditARAnimal
              animal={editAnimal}
              onSuccess={handleEditSuccess}
              onCancel={() => setEditAnimal(null)}
            />
          </div>
        )}

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--button-1)] mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading animals...</p>
          </div>
        ) : (
          <ARAnimalTable
            animals={filteredAnimals}
            onEdit={setEditAnimal}
            onRefresh={fetchAnimals}
          />
        )}
      </div>
      <ToastContainer />
    </div>
  );
} 