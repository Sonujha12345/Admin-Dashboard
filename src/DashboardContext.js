import { createContext, useContext, useState } from "react";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  const users = [
    { id: 1, name: "Sonu Kumar Jha", email: "sonukumarjha1023@gmail.com", role: "Admin" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", role: "User" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Moderator" },
    { id: 4, name: "Alice Johnson", email: "alice@example.com", role: "User" },
    { id: 5, name: "David Lee", email: "david@example.com", role: "User" },
    { id: 6, name: "Emma Wilson", email: "emma@example.com", role: "Moderator" },
    { id: 7, name: "Frank Thomas", email: "frank@example.com", role: "User" },
    { id: 8, name: "Grace Hall", email: "grace@example.com", role: "Admin" },
    { id: 9, name: "Henry Adams", email: "henry@example.com", role: "User" },
    { id: 10, name: "Isla Scott", email: "isla@example.com", role: "Moderator" },
  ];




  return (
    <DashboardContext.Provider value={{ darkMode, setDarkMode, users }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
