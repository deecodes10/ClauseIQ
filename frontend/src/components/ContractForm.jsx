import { useState } from "react";

function ContractForm({
  onAddContract,
  onUpdateContract,
  editingContract,
  onCancel
}) {
  const [name, setName] = useState(editingContract?.name || "");
  const [company, setCompany] = useState(editingContract?.company || "");
  const [type, setType] = useState(editingContract?.type || "Vendor");
  const [expiry, setExpiry] = useState(editingContract?.expiry || "");

  async function handleSubmit(e) {
    e.preventDefault();

    const contract = {
      name,
      company,
      type,
      expiry,
      status: editingContract?.status || "Pending"
    };

    try {
      if (editingContract) {
        await onUpdateContract(editingContract.id, contract);
        alert("Contract updated successfully!");
      } else {
        await onAddContract(contract);
        alert("Contract added successfully!");

        setName("");
        setCompany("");
        setType("Vendor");
        setExpiry("");
      }
    } catch (error) {
      alert("Failed to save contract!");
    }
  }

  return (
    <form className="contract-form" onSubmit={handleSubmit}>

      <h2>
        {editingContract ? "Edit Contract" : "Add New Contract"}
      </h2>

      <label>Contract Name</label>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />

      <label>Company Name</label>
      <input
        type="text"
        value={company}
        onChange={e => setCompany(e.target.value)}
        required
      />

      <label>Contract Type</label>
      <select
        value={type}
        onChange={e => setType(e.target.value)}
      >
        <option>Vendor</option>
        <option>Service</option>
        <option>Employment</option>
        <option>NDA</option>
      </select>

      <label>Expiry Date</label>
      <input
        type="date"
        value={expiry}
        onChange={e => setExpiry(e.target.value)}
        required
      />

      <button type="submit" className="primary-btn">
        {editingContract ? "Save Changes" : "Add Contract"}
      </button>

      {editingContract && (
        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>
      )}

    </form>
  );
}

export default ContractForm;