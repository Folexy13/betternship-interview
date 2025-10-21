import { useEffect, useState } from "react";
import AddUserModal, { UserFormData } from "./components/AddUserModal";

interface User {
  id: number;
  phone: string;
  name: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddUser = async (userData: UserFormData) => {
    try {
      const response = await fetch("http://localhost:7007/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `${userData.firstName} ${userData.lastName}`,
          phone: userData.phone || "",
          email: userData.email,
          role: userData.role,
        }),
      });

      if (response.ok) {
        const newUser = await response.json();
        setUsers([...users, newUser]);
      }
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  const fetchUsers = async () => {
    const response = await fetch("http://localhost:7007/users");
    const data = await response.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="relative">
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
        <header className="mb-12 w-full max-w-4xl flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-800">All Users</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            + Add User
          </button>
        </header>
        <div className="w-full max-w-4xl min-h-[150px]">
          {users.length === 0 ? (
            <p className="text-gray-600">No users found.</p>
          ) : (
            <ul className="space-y-4">
              {users.map((user) => (
                <li
                  key={user.id}
                  className="bg-white shadow-md rounded-lg p-6 mb-4"
                >
                  <h2 className="text-2xl font-semibold text-gray-700">
                    {user.name}
                  </h2>
                  <p className="text-gray-500">Phone: {user.phone}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddUser}
      />
    </div>
  );
}

export default App;
