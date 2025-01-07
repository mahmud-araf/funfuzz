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
      <div className="w-full overflow-x-auto rounded-xl border-2 border-[var(--sec-bg)] shadow-md transform hover:scale-[1.01] transition-all duration-300">
        <table className="w-full text-left text-sm text-gray-500">
          <thead className="bg-[var(--sec-bg)] text-xs uppercase text-white font-bold">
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
              <tr key={user.id} className="border-b bg-white hover:bg-gray-50 transform hover:scale-[1.01] transition-all duration-300">
                <td className="px-6 py-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedUser(user)}
                    className="border-2 border-purple-500 text-purple-500 font-bold bg-transparent hover:bg-transparent hover:text-purple-500 transform hover:scale-110 duration-300"
                  >
                    <FaUser className="h-4 w-4" />
                  </Button>
                </td>
                <td className="px-6 py-4 font-medium">{user.name}</td>
                <td className="px-6 py-4 font-medium">{user.email}</td>
                <td className="px-6 py-4 font-medium">{user.phone || "-"}</td>
                <td className="px-6 py-4 font-medium">{user.address || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="sm:max-w-[400px] p-0 bg-white">
          <DialogTitle className="px-6 py-4 text-lg font-bold border-b">
            User Profile
          </DialogTitle>
          {selectedUser && (
            <div className="p-6">
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-[var(--button-2)]">
                  <img
                    src={selectedUser.dpURL ? `${process.env.NEXT_PUBLIC_ENDPOINT}/${selectedUser.dpURL}` : "/default_profile.jpg"}
                    alt={selectedUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-[var(--sec-bg)]">{selectedUser.name}</h3>
                  <p className="text-gray-500">{selectedUser.email}</p>
                </div>
                <div className="w-full space-y-2">
                  <div>
                    <label className="text-sm text-gray-500">Phone</label>
                    <p className="font-medium">{selectedUser.phone || "-"}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Address</label>
                    <p className="font-medium">{selectedUser.address || "-"}</p>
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