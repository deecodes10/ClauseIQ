import { useState, useEffect } from "react";
import {
  Files,
  CheckCircle,
  Clock,
  CalendarX,
  Plus,
  UserCircle
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import StatsCard from "./components/StatsCard";
import ContractForm from "./components/ContractForm";
import "./App.css";

const API = "http://127.0.0.1:8000/contracts";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [contracts, setContracts] = useState([]);
  const [editingContract, setEditingContract] = useState(null);

  // READ
  useEffect(() => {
    fetch(API)
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch contracts");
        }
        return response.json();
      })
      .then(data => setContracts(data))
      .catch(error => console.error(error));
  }, []);

  // CREATE
  async function addContract(contract) {
    const response = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contract)
    });

    if (!response.ok) {
      throw new Error("Failed to add contract");
    }

    const newContract = await response.json();

    setContracts(previous => [...previous, newContract]);
  }

  // UPDATE
  async function updateContract(id, contract) {
    const response = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contract)
    });

    if (!response.ok) {
      throw new Error("Failed to update contract");
    }

    const updatedContract = await response.json();

    setContracts(previous =>
      previous.map(c =>
        c.id === id ? updatedContract : c
      )
    );
  }

  // EDIT
  function editContract(contract) {
    setEditingContract(contract);
    setActivePage("Edit Contract");
  }

  async function saveEditedContract(id, contract) {
    await updateContract(id, contract);
    setEditingContract(null);
    setActivePage("Contracts");
  }

  // APPROVE / REJECT
  async function changeStatus(contract, status) {
    try {
      await updateContract(contract.id, {
        ...contract,
        status: status
      });
    } catch (error) {
      alert("Failed to update status");
    }
  }

  // DELETE
  async function deleteContract(id) {
    if (!window.confirm("Delete this contract?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setContracts(previous =>
        previous.filter(c => c.id !== id)
      );

    } catch (error) {
      alert("Failed to delete contract");
    }
  }

  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">

        <header className="topbar">
          <span>Workspace / {activePage}</span>

          <div className="profile">
            <UserCircle size={28} />
            <span>Workspace User</span>
          </div>
        </header>

        <div className="page-content">

          {/* DASHBOARD */}

          {activePage === "Dashboard" && (
            <>
              <div className="page-heading">
                <div>
                  <h1>Overview</h1>
                  <p>Manage and monitor your contracts.</p>
                </div>

                <button
                  className="primary-btn"
                  onClick={() => setActivePage("Add Contract")}
                >
                  <Plus size={18} />
                  Add Contract
                </button>
              </div>

              <div className="stats-container">

                <StatsCard
                  title="Total Contracts"
                  count={contracts.length}
                  icon={Files}
                  color="blue"
                />

                <StatsCard
                  title="Approved"
                  count={contracts.filter(
                    c => c.status === "Approved"
                  ).length}
                  icon={CheckCircle}
                  color="green"
                />

                <StatsCard
                  title="Pending"
                  count={contracts.filter(
                    c => c.status === "Pending"
                  ).length}
                  icon={Clock}
                  color="orange"
                />

                <StatsCard
                  title="Rejected"
                  count={contracts.filter(
                    c => c.status === "Rejected"
                  ).length}
                  icon={CalendarX}
                  color="red"
                />

              </div>

              <div className="panel">
                <h2>Recent Contracts</h2>
                <p className="muted">
                  Monitor your latest contract activity.
                </p>

                <table>
                  <thead>
                    <tr>
                      <th>Contract Name</th>
                      <th>Company</th>
                      <th>Type</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {contracts.map(contract => (
                      <tr key={contract.id}>
                        <td>{contract.name}</td>
                        <td>{contract.company}</td>
                        <td>{contract.type}</td>
                        <td>
                          <span className={`status ${contract.status.toLowerCase()}`}>
                            {contract.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {contracts.length === 0 && (
                  <p className="muted">
                    No contracts added yet.
                  </p>
                )}

              </div>
            </>
          )}

          {/* ADD CONTRACT */}

          {activePage === "Add Contract" && (
            <ContractForm
              key="add"
              onAddContract={addContract}
            />
          )}

          {/* EDIT CONTRACT */}

          {activePage === "Edit Contract" && editingContract && (
            <ContractForm
              key={editingContract.id}
              editingContract={editingContract}
              onUpdateContract={saveEditedContract}
              onCancel={() => {
                setEditingContract(null);
                setActivePage("Contracts");
              }}
            />
          )}

          {/* ALL CONTRACTS */}

          {activePage === "Contracts" && (
            <div className="panel">

              <h2>All Contracts</h2>

              <p className="muted">
                View and manage your contracts.
              </p>

              <table>
                <thead>
                  <tr>
                    <th>Contract Name</th>
                    <th>Company</th>
                    <th>Type</th>
                    <th>Expiry Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {contracts.map(contract => (
                    <tr key={contract.id}>

                      <td>{contract.name}</td>
                      <td>{contract.company}</td>
                      <td>{contract.type}</td>
                      <td>{contract.expiry}</td>

                      <td>
                        <span className={`status ${contract.status.toLowerCase()}`}>
                          {contract.status}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">

                          <button
                            className="edit-btn"
                            onClick={() => editContract(contract)}
                          >
                            Edit
                          </button>

                          <button
                            className="approve-btn"
                            disabled={contract.status === "Approved"}
                            onClick={() => changeStatus(contract, "Approved")}
                          >
                            Approve
                          </button>

                          <button
                            className="reject-btn"
                            disabled={contract.status === "Rejected"}
                            onClick={() => changeStatus(contract, "Rejected")}
                          >
                            Reject
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteContract(contract.id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>

              {contracts.length === 0 && (
                <p className="muted">
                  No contracts added yet.
                </p>
              )}

            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;