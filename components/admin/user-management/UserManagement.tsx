"use client";

import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import UserTable from "./UserTable";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { sriracha } from "@/lib/font";
import { FiSearch } from "react-icons/fi";
import { UserProfile } from "@/types/User_Type";
import useProfile from "@/hooks/useProfile";

export default function UserManagement() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const { getUserProfiles } = useProfile();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUserProfiles();
      if (Array.isArray(data)) {
        setUsers(data);
        setFilteredUsers(data);
      } else {
        setUsers([]);
        setFilteredUsers([]);
        toast.info(data.message);
      }
    } catch (error) {
      toast.error("Failed to fetch users");
      setUsers([]);
      setFilteredUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter(user => 
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.address?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchQuery, users]);

  return (
    <div className="w-full min-h-screen flex flex-col mt-20 p-1 md:p-5 bg-[var(--admin-bg-primary)] rounded-lg shadow-lg">
      <div className="bg-[var(--admin-bg-secondary)] p-4 md:p-8 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-all duration-300">
        <h2 className={`${sriracha.className} text-xl md:text-3xl font-bold mb-4 md:mb-6 text-[var(--admin-text-primary)] border-b-2 border-[var(--admin-accent)] pb-2`}>
          User Management
        </h2>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 md:gap-4 mb-4 md:mb-8">
          <div className="relative w-full sm:w-[300px] transform hover:scale-[1.02] transition-all duration-300">
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 md:px-4 py-2 md:py-3 pl-8 md:pl-10 text-sm md:text-base rounded-xl border-2 border-[var(--admin-border)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none"
            />
            <FiSearch className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 text-[var(--admin-text-secondary)] h-4 w-4 md:h-5 md:w-5" />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--admin-accent)] mx-auto"></div>
            <p className="mt-4 text-[var(--admin-text-secondary)]">Loading users...</p>
          </div>
        ) : (
          <UserTable
            users={filteredUsers}
            onRefresh={fetchUsers}
          />
        )}
      </div>
      <ToastContainer />
    </div>
  );
} 