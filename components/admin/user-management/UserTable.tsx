"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { UserProfile } from "@/types/User_Type";
import { toast } from "react-toastify";
import { FaUser } from "react-icons/fa";
import { Dialog, DialogContent, DialogTitle } from "../../ui/dialog";

interface UserTableProps {
  users: UserProfile[];
  onRefresh: () => void;
}

export default function UserTable({ users, onRefresh }: UserTableProps) {
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);

  return (
    <>
      <div className="w-full overflow-x-auto rounded-xl border-2 border-[var(--admin-border)] shadow-md transform hover:scale-[1.01] transition-all duration-300">
        <table className="w-full text-left text-xs md:text-sm text-[var(--admin-text-secondary)]">
          <thead className="bg-[var(--admin-bg-secondary)] text-xs uppercase text-[var(--admin-text-primary)] font-bold">
            <tr>
              <th scope="col" className="px-6 py-4">Profile</th>
              <th scope="col" className="px-6 py-4">Name</th>
              <th scope="col" className="px-6 py-4">Email</th>
              <th scope="col" className="px-6 py-4">Phone</th>
              <th scope="col" className="px-6 py-4">Address</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-[var(--admin-border)] bg-[var(--admin-bg-primary)] hover:bg-[var(--admin-bg-secondary)] transform hover:scale-[1.01] transition-all duration-300">
                <td className="px-6 py-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedUser(user)}
                    className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                  >
                    <FaUser className="h-4 w-4" />
                  </Button>
                </td>
                <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{user.name}</td>
                <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{user.email}</td>
                <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{user.phone || "-"}</td>
                <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{user.address || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="sm:max-w-[400px] p-0 bg-[var(--admin-bg-primary)] border border-[var(--admin-border)]">
          <DialogTitle className="px-6 py-4 text-lg font-bold border-b border-[var(--admin-border)] text-[var(--admin-text-primary)]">
            User Profile
          </DialogTitle>
          {selectedUser && (
            <div className="p-6">
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-[var(--admin-accent)]">
                  <img
                    src={selectedUser.dpURL ? `${process.env.NEXT_PUBLIC_ENDPOINT}/${selectedUser.dpURL}` : "/default_profile.jpg"}
                    alt={selectedUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-[var(--admin-accent)]">{selectedUser.name}</h3>
                  <p className="text-[var(--admin-text-secondary)]">{selectedUser.email}</p>
                </div>
                <div className="w-full space-y-2">
                  <div>
                    <label className="text-sm text-[var(--admin-text-secondary)]">Phone</label>
                    <p className="font-medium text-[var(--admin-text-primary)]">{selectedUser.phone || "-"}</p>
                  </div>
                  <div>
                    <label className="text-sm text-[var(--admin-text-secondary)]">Address</label>
                    <p className="font-medium text-[var(--admin-text-primary)]">{selectedUser.address || "-"}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
} 