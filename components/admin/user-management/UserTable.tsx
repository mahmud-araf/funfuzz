"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { UserProfile } from "@/types/User_Type";
import { toast } from "react-toastify";
import { FaUser } from "react-icons/fa";
import { Dialog, DialogContent, DialogTitle } from "../../ui/dialog";
import { Switch } from "@/components/ui/switch";

interface UserTableProps {
  users: UserProfile[];
  onRefresh: () => void;
  onToggleBan: (id: number) => void;
  toggleLoading: number | null;
}

export default function UserTable({ users, onRefresh, onToggleBan, toggleLoading }: UserTableProps) {
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);

  const formatRole = (role: string) => {
    return role.replace('ROLE_', '');
  };

  const getRoleBadgeClass = (role: string) => {
    return role.includes('ADMIN')
      ? "bg-blue-500 text-white"
      : "bg-green-500 text-white";
  };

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
              <th scope="col" className="px-6 py-4">Role</th>
              <th scope="col" className="px-6 py-4">Status</th>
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
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadgeClass(user.role)}`}>
                    {formatRole(user.role)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={!user.banned}
                      onCheckedChange={() => onToggleBan(user.id)}
                      disabled={toggleLoading === user.id}
                      className={`${
                        user.banned ? 'bg-red-500' : 'bg-green-500'
                      } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)] focus:ring-offset-2`}
                    >
                      <span
                        className={`${
                          !user.banned ? 'translate-x-6' : 'translate-x-1'
                        } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                      />
                    </Switch>
                    <span className="text-xs font-medium text-[var(--admin-text-secondary)]">
                      {toggleLoading === user.id ? (
                        <span className="animate-pulse">Loading...</span>
                      ) : (
                        user.banned ? "Banned" : "Active"
                      )}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
            {
              users.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-4 font-bold text-center text-sm text-[var(--admin-text-secondary)]">No user found.</td>
                </tr>
              )
            }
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
                  <span className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadgeClass(selectedUser.role)}`}>
                    {formatRole(selectedUser.role)}
                  </span>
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