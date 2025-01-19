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
import { FaPlus } from "react-icons/fa";
import AddAdmin from "./AddAdmin";

export default function UserManagement() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [toggleLoading, setToggleLoading] = useState<number | null>(null);
  const [showAddAdmin, setShowAddAdmin] = useState(false);

  const { getUserProfiles, toggleUserBan } = useProfile();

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

  const handleToggleBan = async (userId: number) => {
    try {
      setToggleLoading(userId);
      
      // Make API call first
      const response = await toggleUserBan(userId);
      
      if (response.type === "success") {
        // Update the state after successful API call
        setUsers(prevUsers => {
          return prevUsers.map(user => 
            user.id === userId ? { ...user, banned: !user.banned } : user
          );
        });
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Failed to toggle user ban status");
    } finally {
      setToggleLoading(null);
    }
  };

  const handleAddAdminSuccess = () => {
    setShowAddAdmin(false);
    fetchUsers();
    toast.success("Admin added successfully!");
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const applyFilters = () => {
      let filtered = [...users];

      // Apply role filter
      if (selectedRole !== "all") {
        filtered = filtered.filter(user => user.role === selectedRole);
      }

      // Apply ban status filter
      if (selectedStatus !== "all") {
        filtered = filtered.filter(user => 
          selectedStatus === "banned" ? user.banned : !user.banned
        );
      }

      // Apply search filter
      if (searchQuery) {
        filtered = filtered.filter(user => 
          user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.phone?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.address?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setFilteredUsers(filtered);
    };

    applyFilters();
  }, [searchQuery, users, selectedRole, selectedStatus]);

  return (
    <div className="w-full min-h-screen flex flex-col mt-20 p-1 md:p-5 bg-[var(--admin-bg-primary)] rounded-lg shadow-lg">
      <div className="bg-[var(--admin-bg-secondary)] p-4 md:p-8 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-all duration-300">
        <h2 className={`${sriracha.className} text-xl md:text-3xl font-bold mb-4 md:mb-6 text-[var(--admin-text-primary)] border-b-2 border-[var(--admin-accent)] pb-2`}>
          User Management
        </h2>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 md:gap-4 mb-4 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 md:gap-4 w-full">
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

            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full sm:w-auto px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-xl text-[var(--admin-text-primary)] bg-[var(--admin-bg-primary)] border-2 border-[var(--admin-border)] hover:bg-[var(--admin-bg-secondary)] transition-all duration-300"
            >
              <option value="all">All Roles</option>
              <option value="ROLE_USER">User</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full sm:w-auto px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-xl text-[var(--admin-text-primary)] bg-[var(--admin-bg-primary)] border-2 border-[var(--admin-border)] hover:bg-[var(--admin-bg-secondary)] transition-all duration-300"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="banned">Banned</option>
            </select>
          </div>
          <Button
            onClick={() => setShowAddAdmin(true)}
            className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
          >
            <FaPlus className="mr-2 h-4 w-4" />
            Add Admin
          </Button>
        </div>

        {showAddAdmin && (
          <div className="bg-[var(--admin-bg-primary)] rounded-xl p-3 md:p-6 mb-4 md:mb-8 transform hover:scale-[1.01] transition-all duration-300">
            <h3 className={`${sriracha.className} text-lg md:text-xl font-bold mb-4 md:mb-6 text-[var(--admin-text-primary)]`}>Add New Admin</h3>
            <AddAdmin
              onSuccess={handleAddAdminSuccess}
              onCancel={() => setShowAddAdmin(false)}
            />
          </div>
        )}

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--admin-accent)] mx-auto"></div>
            <p className="mt-4 text-[var(--admin-text-secondary)]">Loading users...</p>
          </div>
        ) : (
          <UserTable
            users={filteredUsers}
            onRefresh={fetchUsers}
            onToggleBan={handleToggleBan}
            toggleLoading={toggleLoading}
          />
        )}
      </div>
      <ToastContainer />
    </div>
  );
} 